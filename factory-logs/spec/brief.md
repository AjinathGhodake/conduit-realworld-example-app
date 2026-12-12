Reading list. Signed-in users can save articles to read later.
- On every article page, a signed-in user sees a "Save for later" button. Clicking it saves the article; the button then reads "Saved" and clicking it again removes it.
- A new page at /reading-list shows the user's saved articles, newest saved first, with title, author and the date it was saved. If the list is empty, it shows "Nothing saved yet".
- The navigation bar shows "Reading list (N)" for signed-in users, where N is the number of saved articles.
- API: POST /api/articles/:slug/save, DELETE /api/articles/:slug/save, GET /api/user/reading-list. All require sign-in; signed-out requests return 401. Saving the same article twice does not create a duplicate.
- A user can save at most 50 articles. What happens on the 51st is up to you; explain the choice.

Existing behaviour must keep working.
