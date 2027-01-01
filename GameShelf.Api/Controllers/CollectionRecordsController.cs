using GameShelf.Api.Dtos;
using GameShelf.Api.Extensions;
using GameShelf.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameShelf.Api.Controllers;

// Toevoegen, wijzigen en verwijderen van je eigen records gaat via /api/collection (CollectionController).
[ApiController]
[Authorize]
[Route("api/[controller]")]
public class CollectionRecordsController : ControllerBase
{
    private readonly ICollectionRecordService _collectionRecords;

    public CollectionRecordsController(ICollectionRecordService collectionRecords)
    {
        _collectionRecords = collectionRecords;
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<CollectionRecordDto>> GetById(int id)
    {
        var collectionRecord = await _collectionRecords.GetByIdAsync(id);
        return collectionRecord is null ? NotFound() : Ok(collectionRecord);
    }

    [HttpGet("me")]
    public async Task<ActionResult<List<CollectionRecordDto>>> GetMine()
        => Ok(await _collectionRecords.GetMine(User.GetUserId()));

    // De uitleenlijst (#114).
    [HttpGet("lending")]
    public async Task<ActionResult<List<LendingBoxDto>>> GetLendingList()
        => Ok(await _collectionRecords.GetLendingListAsync());

    // Een doos aanbieden. De eigenaar is de ingelogde gebruiker (uit het token, niet uit de body).
    // Geen CreatedAtAction: er is geen endpoint voor één doos op de uitleenlijst.
    [HttpPost("lending")]
    public async Task<ActionResult<LendingBoxDto>> CreateLendingBox(CreateLendingBoxDto dto)
        => StatusCode(StatusCodes.Status201Created, await _collectionRecords.CreateLendingBoxAsync(User.GetUserId(), dto));
}
