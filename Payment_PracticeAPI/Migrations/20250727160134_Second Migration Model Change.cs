using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Payment_PracticeAPI.Migrations
{
    /// <inheritdoc />
    public partial class SecondMigrationModelChange : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "CVV",
                table: "PaymentDetails",
                newName: "SecurityCode");

            migrationBuilder.RenameColumn(
                name: "PaymentDetail_Id",
                table: "PaymentDetails",
                newName: "PaymentDetailId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "SecurityCode",
                table: "PaymentDetails",
                newName: "CVV");

            migrationBuilder.RenameColumn(
                name: "PaymentDetailId",
                table: "PaymentDetails",
                newName: "PaymentDetail_Id");
        }
    }
}
