import { ChartNoAxesColumnIcon, LogOutIcon, SettingsIcon, UserRoundPlusIcon } from "lucide-react";
import { type ComponentProps, useRef, useState } from "react";
import { toast } from "sonner";

import { OpenAiProviderIcon } from "@/components/provider-icons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type Account, api, USAGE_URL } from "@/lib/api";
import { navigate, useSearch } from "@/lib/router";

/** Goes to ChatGPT in this tab, which comes back to the plugin when it is done. */
async function startSignIn() {
  try {
    const { url } = await api<{ url: string }>("POST", "/api/sign-in", {});
    window.location.assign(url);
  } catch (error) {
    toast.error(error instanceof Error ? error.message : "ChatGPT couldn’t be opened.");
    throw error;
  }
}

export function ContinueWithChatGpt({
  size = "lg",
}: Readonly<{ size?: ComponentProps<typeof Button>["size"] }>) {
  const [leaving, setLeaving] = useState(false);
  return (
    <Button
      data-oai-siwc-button=""
      disabled={leaving}
      onClick={() => {
        setLeaving(true);
        startSignIn().catch(() => setLeaving(false));
      }}
      size={size}
      type="button"
    >
      <OpenAiProviderIcon data-icon="inline-start" />
      Continue with ChatGPT
    </Button>
  );
}

/** Takes the composer's place until there is a plan to chat with. */
export function SignInCard({ account }: Readonly<{ account: Account }>) {
  const search = useSearch();
  const problem = search.get("sign-in-problem");
  return (
    <div className="mx-auto w-full max-w-[46rem] shrink-0 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-5">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold">
            {account.signedIn ? "This account can’t chat here" : "Use your ChatGPT plan"}
          </h2>
          <p className="max-w-prose text-pretty text-muted-foreground">
            {account.signedIn ? (
              <>
                ChatGPT didn’t let Agent XIV use the plan of{" "}
                {account.email ? <EmailButton email={account.email} /> : "this account"}. Chatting
                needs Plus or Pro.
              </>
            ) : (
              "Agent XIV answers with the usage included in your ChatGPT Plus or Pro plan. There is nothing else to pay."
            )}
          </p>
        </div>
        {problem ? (
          <p className="text-sm text-destructive" role="alert">
            {problem}
          </p>
        ) : null}
        <ContinueWithChatGpt />
      </div>
    </div>
  );
}

/** Looks like an address, and says nothing about the real one, not even how long it is. */
const BLURRED_EMAIL = (
  <span aria-hidden="true" className="blur-[5px] select-none">
    player@example.com
  </span>
);

/** Whose account it is, hidden until a press: the player may be streaming. It hides again with what it stands in. */
function useHiddenEmail(email: string) {
  const [isShown, setIsShown] = useState(false);
  return {
    "aria-label": isShown ? `${email}, hide` : "Email hidden, show",
    children: isShown ? email : BLURRED_EMAIL,
    onClick: () => setIsShown(!isShown),
  };
}

function EmailButton({ email }: Readonly<{ email: string }>) {
  return (
    <button
      {...useHiddenEmail(email)}
      className="rounded-sm wrap-anywhere text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
      type="button"
    />
  );
}

/** The menu's arrow keys only reach its items, so there it is one. */
function EmailMenuItem({ email }: Readonly<{ email: string }>) {
  const { children, ...props } = useHiddenEmail(email);
  return (
    <DropdownMenuItem {...props} className="text-muted-foreground" closeOnClick={false}>
      <span className="min-w-0 truncate">{children}</span>
    </DropdownMenuItem>
  );
}

async function signOut() {
  try {
    const { revoked } = await api<{ revoked: boolean }>("POST", "/api/sign-out");
    if (revoked) toast.success("Signed out.");
    else
      toast.warning("Signed out on this computer.", {
        description:
          "ChatGPT couldn’t be told. To be sure, remove Agent XIV in your ChatGPT settings.",
      });
  } catch (error) {
    toast.error(error instanceof Error ? error.message : "You couldn’t be signed out.");
  }
}

/** Settings, and whose plan the answers use. */
export function AccountMenu({ account }: Readonly<{ account?: Account }>) {
  if (!account?.signedIn) {
    return (
      <Button
        aria-label="Settings"
        className="size-10"
        onClick={() => navigate("/?settings")}
        size="icon"
        type="button"
        variant="ghost"
      >
        <SettingsIcon aria-hidden="true" />
      </Button>
    );
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label="Settings and account"
            className="size-10"
            size="icon"
            variant="ghost"
          />
        }
      >
        <SettingsIcon aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64" side="top">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="flex items-center gap-2 text-foreground">
              <OpenAiProviderIcon className="size-4" />
              {account.canUsePlan ? "Using ChatGPT plan" : "Signed in with ChatGPT"}
            </span>
          </DropdownMenuLabel>
          {account.email ? <EmailMenuItem email={account.email} /> : null}
          <DropdownMenuItem onClick={() => navigate("/?settings")}>
            <SettingsIcon aria-hidden="true" />
            Settings
          </DropdownMenuItem>
          <DropdownMenuItem render={<a href={USAGE_URL} rel="noreferrer" target="_blank" />}>
            <ChartNoAxesColumnIcon aria-hidden="true" />
            Manage usage
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => void startSignIn().catch(() => undefined)}>
            <UserRoundPlusIcon aria-hidden="true" />
            Use another account
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => void signOut()}>
          <LogOutIcon aria-hidden="true" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** OpenAI asks for this once, after the very first sign-in. */
export function PlanNotice() {
  const search = useSearch();
  const confirmRef = useRef<HTMLButtonElement>(null);
  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) navigate("/", { replace: true });
      }}
      open={search.get("signed-in") === "first"}
    >
      <DialogContent initialFocus={confirmRef}>
        <DialogHeader>
          <OpenAiProviderIcon className="mb-2 size-8" />
          <DialogTitle>You’re using your ChatGPT plan</DialogTitle>
          <DialogDescription>
            What you ask Agent XIV counts towards your ChatGPT plan. You can see and manage your
            usage in{" "}
            <a href={USAGE_URL} rel="noreferrer" target="_blank">
              ChatGPT settings
            </a>
            .
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button ref={confirmRef} />}>Got it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** The plugin installer's settings button opens this. */
export function Settings({ account }: Readonly<{ account?: Account }>) {
  const search = useSearch();
  const usageRef = useRef<HTMLAnchorElement>(null);
  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) navigate("/", { replace: true });
      }}
      open={search.has("settings")}
    >
      {/* Not the email, where the first press on a key would show it. */}
      <DialogContent initialFocus={usageRef}>
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Your chats and your sign-in stay on this computer. Agent XIV has no server of its own.
          </DialogDescription>
        </DialogHeader>
        <section aria-labelledby="settings-account" className="flex flex-col items-start gap-3">
          <div className="space-y-1">
            <h3 className="text-sm font-medium">What the AI can do</h3>
            <p className="text-sm text-pretty text-muted-foreground">
              When you ask, it can look at your game: your character, what’s around you, the game’s
              chat and pictures of the screen. It can also put a flag on your map, target, emote and
              change gear for you. It can’t open, change or run anything on your computer.
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-medium" id="settings-account">
              ChatGPT
            </h3>
            <p className="text-sm text-pretty text-muted-foreground">
              {account?.signedIn ? (
                <>
                  Signed in
                  {account.email ? (
                    <>
                      {" "}
                      as <EmailButton email={account.email} />
                    </>
                  ) : null}
                  . Answers count towards this account’s plan.
                </>
              ) : (
                "Sign in to chat with your ChatGPT Plus or Pro plan. Raid guides work without it."
              )}
            </p>
          </div>
          {account?.signedIn ? (
            <div className="flex flex-wrap gap-2">
              <Button
                nativeButton={false}
                render={<a href={USAGE_URL} ref={usageRef} rel="noreferrer" target="_blank" />}
                size="sm"
                variant="outline"
              >
                Manage usage
              </Button>
              <Button
                onClick={() => void startSignIn().catch(() => undefined)}
                size="sm"
                variant="outline"
              >
                Use another account
              </Button>
              <Button onClick={() => void signOut()} size="sm" variant="outline">
                Sign out
              </Button>
            </div>
          ) : (
            <ContinueWithChatGpt size="sm" />
          )}
        </section>
      </DialogContent>
    </Dialog>
  );
}
