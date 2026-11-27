using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GameShelf.Api.Migrations
{
    /// <inheritdoc />
    public partial class StoreWishEnumsAsIntegers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("""
                CREATE TABLE "__WishEnumCheck" ("Valid" INTEGER NOT NULL CHECK ("Valid" = 1));
                INSERT INTO "__WishEnumCheck" ("Valid")
                SELECT CASE WHEN "Priority" IN ('high', 'normal', 'low')
                    AND "Condition" IN ('Nieuw', 'Zo goed als nieuw', 'In slechte staat', 'Maakt niet uit')
                    AND "Edition" IN ('Nederlands', 'Engels', 'Maakt niet uit')
                    THEN 1 ELSE 0 END
                FROM "Wishes";
                DROP TABLE "__WishEnumCheck";
                """);

            migrationBuilder.Sql("""
                UPDATE "Wishes"
                SET "Priority" = CASE "Priority"
                        WHEN 'high' THEN 0 WHEN 'normal' THEN 1 WHEN 'low' THEN 2 END,
                    "Condition" = CASE "Condition"
                        WHEN 'Nieuw' THEN 0 WHEN 'Zo goed als nieuw' THEN 1
                        WHEN 'In slechte staat' THEN 2 WHEN 'Maakt niet uit' THEN 3 END,
                    "Edition" = CASE "Edition"
                        WHEN 'Nederlands' THEN 0 WHEN 'Engels' THEN 1
                        WHEN 'Maakt niet uit' THEN 2 END;
                """);

            migrationBuilder.AlterColumn<int>(
                name: "Priority",
                table: "Wishes",
                type: "INTEGER",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "TEXT");

            migrationBuilder.AlterColumn<int>(
                name: "Edition",
                table: "Wishes",
                type: "INTEGER",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "TEXT");

            migrationBuilder.AlterColumn<int>(
                name: "Condition",
                table: "Wishes",
                type: "INTEGER",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "TEXT");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "Priority",
                table: "Wishes",
                type: "TEXT",
                nullable: false,
                oldClrType: typeof(int),
                oldType: "INTEGER");

            migrationBuilder.AlterColumn<string>(
                name: "Edition",
                table: "Wishes",
                type: "TEXT",
                nullable: false,
                oldClrType: typeof(int),
                oldType: "INTEGER");

            migrationBuilder.AlterColumn<string>(
                name: "Condition",
                table: "Wishes",
                type: "TEXT",
                nullable: false,
                oldClrType: typeof(int),
                oldType: "INTEGER");

            migrationBuilder.Sql("""
                UPDATE "Wishes"
                SET "Priority" = CASE "Priority"
                        WHEN '0' THEN 'high' WHEN '1' THEN 'normal' WHEN '2' THEN 'low' END,
                    "Condition" = CASE "Condition"
                        WHEN '0' THEN 'Nieuw' WHEN '1' THEN 'Zo goed als nieuw'
                        WHEN '2' THEN 'In slechte staat' WHEN '3' THEN 'Maakt niet uit' END,
                    "Edition" = CASE "Edition"
                        WHEN '0' THEN 'Nederlands' WHEN '1' THEN 'Engels'
                        WHEN '2' THEN 'Maakt niet uit' END;
                """);
        }
    }
}
