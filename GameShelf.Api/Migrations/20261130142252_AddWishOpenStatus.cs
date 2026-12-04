using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GameShelf.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddWishOpenStatus : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Wishes_UserId",
                table: "Wishes");

            migrationBuilder.AddColumn<bool>(
                name: "IsOpen",
                table: "Wishes",
                type: "INTEGER",
                nullable: false,
                defaultValue: true);

            // Keep existing wishes; close only older duplicates before adding the unique index.
            migrationBuilder.Sql("""
                UPDATE Wishes SET IsOpen = 0
                WHERE Id NOT IN (
                    SELECT MIN(Id) FROM Wishes GROUP BY UserId, GameId
                );
                """);

            migrationBuilder.CreateIndex(
                name: "IX_Wishes_UserId_GameId",
                table: "Wishes",
                columns: new[] { "UserId", "GameId" },
                unique: true,
                filter: "IsOpen = 1");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Wishes_UserId_GameId",
                table: "Wishes");

            migrationBuilder.DropColumn(
                name: "IsOpen",
                table: "Wishes");

            migrationBuilder.CreateIndex(
                name: "IX_Wishes_UserId",
                table: "Wishes",
                column: "UserId");
        }
    }
}
