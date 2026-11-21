# Adding to the island museum

Edit `data/inventory.yaml`. Keep the section IDs; the icon navigation links to them.
Entries are grouped by **your collection year**, newest first. Within each year,
they appear in the order written. Delete the sample entries when adding real ones.

## Books, TV, Movies, Performance, Games

Add an item to the relevant section's `items` list:

```yaml
      - year: 2026
        neodb: "https://neodb.social/book/ITEM-ID/"
```

Use the full NeoDB detail-page URL. Hugo fetches the title and cover from NeoDB
when building the site; the cover links to that detail page. A build is required
to publish additions. Optional `title` and `cover` fields override fetched values
and also provide a fallback if NeoDB is unavailable:

```yaml
      - year: 2026
        title: "作品名稱"
        neodb: "https://neodb.social/movie/ITEM-ID/"
        cover: "https://example.com/cover.jpg"
```

For an entry without NeoDB, use `title`, `cover`, `url`, and `year` instead.
`placeholder: true` makes an intentionally unlinked sample; remove that field
for real entries. Images without covers show a neutral placeholder.

## Articles, Videos, Podcasts

```yaml
      - year: 2026
        title: "文章／影片／節目名稱"
        author: "作者或主持人"
        url: "https://example.com/detail"
```

The whole title-and-author row links out in a new tab. The author appears beside
the dotted leader on desktop and beneath the title on small screens. Everything is a jump
to the top of the collection; the other navigation icons jump to their sections.
