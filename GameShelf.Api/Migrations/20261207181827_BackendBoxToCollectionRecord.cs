using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GameShelf.Api.Migrations
{
    /// <inheritdoc />
    public partial class BackendBoxToCollectionRecord : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_LoanRequests_Boxes_BoxId",
                table: "LoanRequests");

            migrationBuilder.DropTable(
                name: "Boxes");

            migrationBuilder.RenameColumn(
                name: "BoxId",
                table: "LoanRequests",
                newName: "CollectionRecordId");

            migrationBuilder.RenameIndex(
                name: "IX_LoanRequests_BoxId_UserId",
                table: "LoanRequests",
                newName: "IX_LoanRequests_CollectionRecordId_UserId");

            migrationBuilder.AddColumn<bool>(
                name: "IsArchived",
                table: "CollectionRecords",
                type: "INTEGER",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<int>(
                name: "UserId",
                table: "CollectionRecords",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_CollectionRecords_UserId",
                table: "CollectionRecords",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_CollectionRecords_Users_UserId",
                table: "CollectionRecords",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_LoanRequests_CollectionRecords_CollectionRecordId",
                table: "LoanRequests",
                column: "CollectionRecordId",
                principalTable: "CollectionRecords",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_CollectionRecords_Users_UserId",
                table: "CollectionRecords");

            migrationBuilder.DropForeignKey(
                name: "FK_LoanRequests_CollectionRecords_CollectionRecordId",
                table: "LoanRequests");

            migrationBuilder.DropIndex(
                name: "IX_CollectionRecords_UserId",
                table: "CollectionRecords");

            migrationBuilder.DropColumn(
                name: "IsArchived",
                table: "CollectionRecords");

            migrationBuilder.DropColumn(
                name: "UserId",
                table: "CollectionRecords");

            migrationBuilder.RenameColumn(
                name: "CollectionRecordId",
                table: "LoanRequests",
                newName: "BoxId");

            migrationBuilder.RenameIndex(
                name: "IX_LoanRequests_CollectionRecordId_UserId",
                table: "LoanRequests",
                newName: "IX_LoanRequests_BoxId_UserId");

            migrationBuilder.CreateTable(
                name: "Boxes",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    GameId = table.Column<int>(type: "INTEGER", nullable: false),
                    UserId = table.Column<int>(type: "INTEGER", nullable: false),
                    Condition = table.Column<string>(type: "TEXT", nullable: false),
                    IsArchived = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Boxes", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Boxes_Games_GameId",
                        column: x => x.GameId,
                        principalTable: "Games",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Boxes_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Boxes_GameId",
                table: "Boxes",
                column: "GameId");

            migrationBuilder.CreateIndex(
                name: "IX_Boxes_UserId",
                table: "Boxes",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_LoanRequests_Boxes_BoxId",
                table: "LoanRequests",
                column: "BoxId",
                principalTable: "Boxes",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
