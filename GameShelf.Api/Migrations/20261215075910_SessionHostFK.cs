using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GameShelf.Api.Migrations
{
    /// <inheritdoc />
    public partial class SessionHostFK : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "MaxPlayers",
                table: "Sessions");

            migrationBuilder.RenameColumn(
                name: "OrganizerId",
                table: "Sessions",
                newName: "HostId");

            migrationBuilder.RenameColumn(
                name: "MinPlayers",
                table: "Sessions",
                newName: "Capacity");

            migrationBuilder.CreateIndex(
                name: "IX_Sessions_HostId",
                table: "Sessions",
                column: "HostId");

            migrationBuilder.AddForeignKey(
                name: "FK_Sessions_Users_HostId",
                table: "Sessions",
                column: "HostId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Sessions_Users_HostId",
                table: "Sessions");

            migrationBuilder.DropIndex(
                name: "IX_Sessions_HostId",
                table: "Sessions");

            migrationBuilder.RenameColumn(
                name: "HostId",
                table: "Sessions",
                newName: "OrganizerId");

            migrationBuilder.RenameColumn(
                name: "Capacity",
                table: "Sessions",
                newName: "MinPlayers");

            migrationBuilder.AddColumn<int>(
                name: "MaxPlayers",
                table: "Sessions",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);
        }
    }
}
