namespace GameShelf.Api.Services;

public class ClubRules
{
    private readonly int _offerValidDays;

    public int MaxLoanDays { get; }

    public ClubRules(IConfiguration configuration)
    {
        MaxLoanDays = configuration.GetValue<int>("ClubSettings:MaxLoanDays");
        _offerValidDays = configuration.GetValue<int>("ClubSettings:OfferValidDays");

        if (MaxLoanDays <= 0 || _offerValidDays <= 0)
            throw new InvalidOperationException("ClubSettings moet positieve aantallen dagen bevatten.");
    }

    // De inleverdatum moet na de start liggen en mag op de laatste dag valle
    public bool IsLoanDueDateAllowed(DateOnly startDate, DateOnly dueDate) => dueDate > startDate && dueDate <= startDate.AddDays(MaxLoanDays);

    // Een aanbod is ook op de laatste geldige dag nog geldig
    public bool IsOfferValid(DateOnly offeredOn, DateOnly today) => today <= offeredOn.AddDays(_offerValidDays);
}