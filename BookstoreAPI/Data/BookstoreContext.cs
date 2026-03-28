using BookstoreAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace BookstoreAPI.Data
{
    public class BookstoreContext : DbContext
    {
        public BookstoreContext(DbContextOptions<BookstoreContext> options) : base(options) { }

        public DbSet<Book> Books { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Book>(entity =>
            {
                entity.HasKey(e => e.BookId);
                entity.Property(e => e.BookId).HasColumnName("BookID");
                entity.Property(e => e.Title).HasColumnName("Title");
                entity.Property(e => e.Author).HasColumnName("Author");
                entity.Property(e => e.Publisher).HasColumnName("Publisher");
                entity.Property(e => e.ISBN).HasColumnName("ISBN");
                entity.Property(e => e.Classification).HasColumnName("Classification");
                entity.Property(e => e.Category).HasColumnName("Category");
                entity.Property(e => e.PageCount).HasColumnName("PageCount");
                entity.Property(e => e.Price).HasColumnName("Price");
            });
        }
    }
}
