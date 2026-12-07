using GameShelf.Api.Exceptions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace GameShelf.Api.Filters;

// Turns service exceptions into the same ValidationProblemDetails shape that
// [ApiController] model validation produces, so the frontend handles one format.
// A filter (not exception-handler middleware) so the CORS headers stay on the response.
public class ApiExceptionFilter : IExceptionFilter
{
    public void OnException(ExceptionContext context)
    {
        switch (context.Exception)
        {
            case ValidationFailedException ex:
                context.Result = new ObjectResult(new ValidationProblemDetails(
                    ex.Errors.ToDictionary(e => e.Key, e => e.Value))
                {
                    Status = StatusCodes.Status400BadRequest,
                    Title = ex.Message
                })
                { StatusCode = StatusCodes.Status400BadRequest };
                context.ExceptionHandled = true;
                break;

            case ConflictException ex:
                context.Result = new ObjectResult(new ValidationProblemDetails(
                    new Dictionary<string, string[]> { [ex.Field] = [ex.Message] })
                {
                    Status = StatusCodes.Status409Conflict,
                    Title = ex.Message
                })
                { StatusCode = StatusCodes.Status409Conflict };
                context.ExceptionHandled = true;
                break;

            case ForbiddenException ex:
                context.Result = new ObjectResult(new ProblemDetails
                {
                    Status = StatusCodes.Status403Forbidden,
                    Title = ex.Message
                })
                { StatusCode = StatusCodes.Status403Forbidden };
                context.ExceptionHandled = true;
                break;

            case UnauthorizedException ex:
                context.Result = new ObjectResult(new ProblemDetails
                {
                    Status = StatusCodes.Status401Unauthorized,
                    Title = ex.Message
                })
                { StatusCode = StatusCodes.Status401Unauthorized };
                context.ExceptionHandled = true;
                break;
        }
    }
}
