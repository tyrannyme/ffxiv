using System;
using System.IO;
using System.Net.Http;
using System.Threading;

namespace AgentXiv.ChatGpt;

/// <summary>What the interface has to explain, or offer a button for.</summary>
public enum PlanProblem
{
    /// <summary>OpenAI refused the request. The code says why.</summary>
    Failed,
    SignedOut,
    /// <summary>Signed in, but without allowing use of the plan.</summary>
    PlanNotAllowed,
    /// <summary>This account can't share its plan, such as a free one.</summary>
    NotEligible,
    LimitReached,
    /// <summary>OpenAI has a problem that should pass.</summary>
    Unavailable,
    NoConnection,
}

/// <summary>
/// A request that the player's plan didn't complete.
/// https://developers.openai.com/siwc/token-sharing-open-source/errors-and-recovery
/// </summary>
public sealed class PlanException(PlanProblem problem, string? code = null, Exception? inner = null)
    : Exception($"ChatGPT plan: {problem} ({code ?? "no code"})", inner)
{
    public PlanProblem Problem { get; } = problem;
    public string? Code { get; } = code;

    /// <summary>OpenAI's ID for the request, for a bug report.</summary>
    public string? RequestId { get; init; }

    public static PlanProblem FromCode(string? code, int status) => code switch
    {
        "subscription_sharing_usage_limit_exceeded" => PlanProblem.LimitReached,
        "subscription_sharing_user_not_eligible" => PlanProblem.NotEligible,
        "chatpass_v2_scope_not_authorized" or "chatpass_v2_invalid_authorization_context" => PlanProblem.PlanNotAllowed,
        "subscription_sharing_usage_unavailable" or "subscription_sharing_user_unavailable" => PlanProblem.Unavailable,
        "server_is_overloaded" or "server_error" or "rate_limit_exceeded" => PlanProblem.Unavailable,
        _ => status is 429 or >= 500 ? PlanProblem.Unavailable : PlanProblem.Failed,
    };

    public static bool IsConnectionProblem(Exception error, CancellationToken ct) =>
        error is HttpRequestException or IOException || (error is OperationCanceledException && !ct.IsCancellationRequested);
}
