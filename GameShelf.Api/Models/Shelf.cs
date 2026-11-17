namespace GameShelf.Api.Models;

public class Shelf : IEntity
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string ImageUrl { get; set; }
}