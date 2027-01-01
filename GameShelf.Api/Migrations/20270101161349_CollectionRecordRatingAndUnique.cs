using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GameShelf.Api.Migrations
{
    /// <inheritdoc />
    public partial class CollectionRecordRatingAndUnique : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // De unieke index (UserId, GameId) faalt als een lid hetzelfde spel nu al vaker heeft.
            // Voeg dubbele records daarom eerst samen in het oudste record.

            // 1. Had iemand een openstaande (Status 0) aanvraag op meerdere dubbele dozen, dan blijft de oudste over.
            migrationBuilder.Sql("""
                DELETE FROM LoanRequests
                WHERE Status = 0 AND EXISTS (
                    SELECT 1
                    FROM CollectionRecords mine
                    JOIN CollectionRecords same ON same.UserId = mine.UserId AND same.GameId = mine.GameId
                    JOIN LoanRequests older ON older.CollectionRecordId = same.Id
                    WHERE mine.Id = LoanRequests.CollectionRecordId
                      AND older.UserId = LoanRequests.UserId AND older.Status = 0 AND older.Id < LoanRequests.Id);
                """);

            // 2. Alle andere aanvragen verhuizen naar het oudste record.
            migrationBuilder.Sql("""
                UPDATE LoanRequests
                SET CollectionRecordId = (
                    SELECT MIN(same.Id)
                    FROM CollectionRecords mine
                    JOIN CollectionRecords same ON same.UserId = mine.UserId AND same.GameId = mine.GameId
                    WHERE mine.Id = LoanRequests.CollectionRecordId);
                """);

            // 3. Het oudste record krijgt de verste status, alle speelbeurten en alle notities.
            migrationBuilder.Sql("""
                UPDATE CollectionRecords
                SET Status = (SELECT MAX(Status) FROM CollectionRecords same
                              WHERE same.UserId = CollectionRecords.UserId AND same.GameId = CollectionRecords.GameId),
                    NumberOfPlays = (SELECT SUM(NumberOfPlays) FROM CollectionRecords same
                                     WHERE same.UserId = CollectionRecords.UserId AND same.GameId = CollectionRecords.GameId),
                    IsArchived = (SELECT MIN(IsArchived) FROM CollectionRecords same
                                  WHERE same.UserId = CollectionRecords.UserId AND same.GameId = CollectionRecords.GameId),
                    Note = COALESCE((SELECT group_concat(Note, ' / ') FROM (
                                        SELECT Note FROM CollectionRecords same
                                        WHERE same.UserId = CollectionRecords.UserId AND same.GameId = CollectionRecords.GameId AND Note <> ''
                                        GROUP BY Note ORDER BY MIN(Id))), '')
                WHERE EXISTS (SELECT 1 FROM CollectionRecords same
                              WHERE same.UserId = CollectionRecords.UserId AND same.GameId = CollectionRecords.GameId
                                AND same.Id > CollectionRecords.Id);
                """);

            // 4. Nu kunnen de dubbele records weg.
            migrationBuilder.Sql("""
                DELETE FROM CollectionRecords
                WHERE Id NOT IN (SELECT MIN(Id) FROM CollectionRecords GROUP BY UserId, GameId);
                """);

            migrationBuilder.DropIndex(
                name: "IX_CollectionRecords_UserId",
                table: "CollectionRecords");

            migrationBuilder.AlterColumn<int>(
                name: "ShelfId",
                table: "CollectionRecords",
                type: "INTEGER",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "INTEGER");

            migrationBuilder.AddColumn<int>(
                name: "Rating",
                table: "CollectionRecords",
                type: "INTEGER",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_CollectionRecords_UserId_GameId",
                table: "CollectionRecords",
                columns: new[] { "UserId", "GameId" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_CollectionRecords_UserId_GameId",
                table: "CollectionRecords");

            migrationBuilder.DropColumn(
                name: "Rating",
                table: "CollectionRecords");

            migrationBuilder.AlterColumn<int>(
                name: "ShelfId",
                table: "CollectionRecords",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "INTEGER",
                oldNullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_CollectionRecords_UserId",
                table: "CollectionRecords",
                column: "UserId");
        }
    }
}
