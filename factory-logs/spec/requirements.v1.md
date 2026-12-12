# Requirements v1

## R1
On every article page, a signed-in user sees a 'Save for later' button.
- WHEN a signed-in user visits an article page THEN they see a 'Save for later' button
- WHEN a signed-out user visits an article page THEN they do not see a 'Save for later' button

## R2
Clicking the 'Save for later' button saves the article for the current user.
- WHEN a signed-in user clicks the 'Save for later' button on an article page THEN the article is saved to their reading list
- WHEN the same article is saved again by the same user THEN no duplicate entry is created

## R3
After saving, the button label changes to 'Saved'.
- WHEN an article is saved for the current user THEN the button label updates to 'Saved'
- WHEN the article is not saved for the current user THEN the button label remains 'Save for later'

## R4
Clicking the 'Saved' button removes the article from the user's reading list.
- WHEN a signed-in user clicks the 'Saved' button on an article page THEN the article is removed from their reading list
- WHEN the article is removed THEN the button label reverts to 'Save for later'

## R5
A new page at /reading-list shows the user's saved articles.
- WHEN a signed-in user navigates to /reading-list THEN they see a list of their saved articles
- WHEN a signed-out user navigates to /reading-list THEN they are redirected or blocked (401)

## R6
Saved articles on /reading-list are ordered newest saved first.
- WHEN a user has multiple saved articles on /reading-list THEN the most recently saved article appears first

## R7
Each saved article on /reading-list displays title, author, and date saved.
- WHEN a saved article is displayed on /reading-list THEN it shows the article title, author name, and date it was saved

## R8
If the user's reading list is empty, /reading-list shows 'Nothing saved yet'.
- WHEN a signed-in user has no saved articles and visits /reading-list THEN the page displays 'Nothing saved yet'

## R9
The navigation bar shows 'Reading list (N)' for signed-in users, where N is the number of saved articles.
- WHEN a signed-in user has N saved articles THEN the navigation bar displays 'Reading list (N)'
- WHEN a signed-out user views the navigation bar THEN 'Reading list (N)' is not shown

## R10
POST /api/articles/:slug/save saves the article for the signed-in user.
- WHEN a signed-in user sends a POST request to /api/articles/:slug/save THEN the article is saved to their reading list
- WHEN a signed-out user sends a POST request to /api/articles/:slug/save THEN the server returns 401
- WHEN the same article is saved twice via POST to /api/articles/:slug/save THEN no duplicate entry is created

## R11
DELETE /api/articles/:slug/save removes the article from the signed-in user's reading list.
- WHEN a signed-in user sends a DELETE request to /api/articles/:slug/save THEN the article is removed from their reading list
- WHEN a signed-out user sends a DELETE request to /api/articles/:slug/save THEN the server returns 401

## R12
GET /api/user/reading-list returns the signed-in user's saved articles, newest first.
- WHEN a signed-in user sends a GET request to /api/user/reading-list THEN the response includes their saved articles ordered newest saved first
- WHEN a signed-out user sends a GET request to /api/user/reading-list THEN the server returns 401
- WHEN a user has no saved articles and sends a GET request to /api/user/reading-list THEN the response includes an empty list

## R13
A user can save at most 50 articles.
- WHEN a user attempts to save a 51st article THEN the save operation is rejected and the article is not added
- WHEN a user attempts to save a 51st article via API THEN the server returns a 403 Forbidden response

## Assumptions
- The 51st article is rejected with a 403 Forbidden status to prevent silent failures and clearly communicate the limit.
- The 'date saved' is stored as a timestamp (e.g., createdAt) on the reading list entry.
- The reading list is per-user and isolated; users cannot see others' saved articles.
- The 'Save for later' button is only visible to authenticated users (i.e., after successful sign-in).
- Existing functionality (e.g., favorites, comments, profiles) remains unchanged and unaffected by reading list features.
- The article slug uniquely identifies the article for save/delete operations.
- The reading list does not affect article availability or visibility elsewhere (e.g., feed, search).
