namespace GameShelf.Api.Exceptions;

// A business rule failed on one or more fields (becomes HTTP 400).
public class ValidationFailedException : Exception
{
    public IReadOnlyDictionary<string, string[]> Errors { get; }

    public ValidationFailedException(string field, string message)
        : this(new Dictionary<string, string[]> { [field] = [message] }) { }

    public ValidationFailedException(IReadOnlyDictionary<string, string[]> errors)
        : base("Een of meer velden zijn ongeldig.")
    {
        Errors = errors;
    }
}

// The request is valid but clashes with existing data (becomes HTTP 409).
public class ConflictException : Exception
{
    public string Field { get; }

    public ConflictException(string field, string message) : base(message)
    {
        Field = field;
    }
}
