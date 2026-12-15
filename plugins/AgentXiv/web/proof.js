// A bare page that shows every risky part working. The real interface replaces it.
const $ = (id) => document.getElementById(id);

const problems = {
  SignedOut: "You're signed out. Sign in again to keep chatting.",
  PlanNotAllowed: "Agent XIV isn't allowed to use your ChatGPT plan. Sign in again and allow it.",
  NotEligible: "This ChatGPT account can't share its plan. It needs ChatGPT Plus or Pro.",
  LimitReached: "Usage limit reached. Review your limits at chatgpt.com/settings/usage.",
  Unavailable: "ChatGPT is having trouble right now. Try again in a moment.",
  NoConnection: "The connection to ChatGPT was lost. Try again.",
  Failed: "ChatGPT couldn't answer that.",
};

async function call(path, body) {
  const response = await fetch(path, body && { body: JSON.stringify(body), method: "POST" });
  if (!response.ok) {
    const problem = await response.json();
    throw new Error(`${problems[problem.problem]} (${problem.code ?? "no code"})`);
  }
  return response;
}

function add(text) {
  const line = document.createElement("li");
  line.textContent = text;
  $("log").append(line);
  return line;
}

let savedAccount = null;

async function signIn() {
  location.href = (await (await call("/api/sign-in", { account: savedAccount })).json()).url;
}

async function showAccount() {
  const account = await (await call("/api/account")).json();
  const parameters = new URLSearchParams(location.search);
  history.replaceState(null, "", "/");
  $("sign-in").hidden = account.canUsePlan && account.signedIn;
  $("sign-out").hidden = !account.signedIn;
  $("status").textContent =
    parameters.get("sign-in-problem") ??
    (account.signedIn ? `Signed in as ${account.email}.` : "Use your own ChatGPT plan to chat.");
  savedAccount = account.account;
  if (!account.signedIn) return;
  const models = await (await call("/api/models")).json();
  $("model").replaceChildren(...models.map(({ id, name }) => new Option(name, id)));
  $("chat").hidden = false;
}

async function ask() {
  $("log").replaceChildren();
  const response = await call("/api/chat", {
    message: $("message").value,
    model: $("model").value,
  });
  const answer = document.createElement("li");
  let rest = "";
  for await (const part of response.body.pipeThrough(new TextDecoderStream())) {
    const events = (rest + part).split("\n\n");
    rest = events.pop();
    for (const event of events) {
      const data = JSON.parse(event.slice("data: ".length));
      if (data.type === "text") {
        answer.append(data.delta);
        $("log").append(answer);
      } else if (data.type === "tool") {
        add(`Looking it up: ${data.name} ${data.input}`);
      } else if (data.type === "result") {
        const items = data.failed ? [] : JSON.parse(data.output);
        const line = add(`${items.length} items found `);
        for (const item of items.slice(0, 5)) {
          const icon = new Image(40, 40);
          icon.alt = item.name;
          icon.src = `/game/icon/${item.icon}.png`;
          line.append(icon);
        }
      } else if (data.type === "problem") {
        add(`${problems[data.problem]} (${data.code ?? "no code"})`);
      } else {
        add("Done.");
      }
    }
  }
}

const report = (error) => {
  $("status").textContent = error.message;
};
$("sign-in").addEventListener("click", () => signIn().catch(report));
$("chat").addEventListener("submit", (event) => {
  event.preventDefault();
  ask().catch(report);
});
$("sign-out").addEventListener("click", () =>
  call("/api/sign-out", {}).then(() => location.reload(), report),
);
showAccount().catch(report);
