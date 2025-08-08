using Microsoft.EntityFrameworkCore;

namespace Payment_PracticeAPI.Models
{
    public class PaymentDetailContext : DbContext
    {
        public PaymentDetailContext(DbContextOptions options) : base(options)
        {

        }
        public DbSet<PaymentDetails> PaymentDetails { get; set; }
    }
}
//Migration is the process of creating a physical database from the model and context class in my case PaymentDetailContext.cs and PaymentDetails.cs.
//PM> Add-Migration "FirstMigration"
//This command creates a migration file that contains the necessary code to create the database schema based on the model.
//PM> Update-Database
//This command applies the migration to the database, creating the tables and columns as defined in the model class.