using GameShelf.Api.Services;
using Microsoft.Extensions.Configuration;

namespace GameShelf.Api.Tests;

public class ClubRulesTests
{
    [Fact]
    public void OfferIsValidOnLastDay()
    {
        var rules = CreateRules();
        var offeredOn = new DateOnly(2026, 12, 1);

        Assert.True(rules.IsOfferValid(offeredOn, new DateOnly(2026, 12, 8)));
    }

    [Fact]
    public void OfferIsExpiredDayAfterLastDay()
    {
        var rules = CreateRules();
        var offeredOn = new DateOnly(2026, 12, 1);

        Assert.False(rules.IsOfferValid(offeredOn, new DateOnly(2026, 12, 9)));
    }

    private static ClubRules CreateRules()
    {
        var settings = new Dictionary<string, string?>
        {
            ["ClubSettings:MaxLoanDays"] = "14",
            ["ClubSettings:OfferValidDays"] = "7"
        };
        var configuration = new ConfigurationBuilder().AddInMemoryCollection(settings).Build();
        return new ClubRules(configuration);
    }
}
