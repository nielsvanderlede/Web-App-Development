namespace GameShelf.Api.Models;

// Vaste nummers, zodat de waarden in de database niet verschuiven als er een status bijkomt.
public enum LoanRequestStatus
{
    Pending = 0,
    Approved = 1,
    Rejected = 2
}
