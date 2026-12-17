namespace GameShelf.Api.Services;

// Een plek voor 'vandaag'. In een test kan een andere klok een vaste dag geven.
public interface IClock
{
    DateOnly Today { get; }
}

public class SystemClock : IClock
{
    public DateOnly Today => DateOnly.FromDateTime(DateTime.Today);
}
