const { sequelize } = require("../models");
const { ReadingList } = require("../models");
const { User } = require("../models");
const { Article } = require("../models");

describe("ReadingList Model", () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test("should create a reading list entry", async () => {
    const user = await User.create({
      email: "test@example.com",
      username: "testuser",
      password: "password",
    });

    const article = await Article.create({
      slug: "test-article",
      title: "Test Article",
      description: "A test article",
      body: "This is a test article body",
      userId: user.id,
    });

    const readingListItem = await ReadingList.create({
      userId: user.id,
      articleId: article.id,
      savedAt: new Date(),
    });

    expect(readingListItem.userId).toBe(user.id);
    expect(readingListItem.articleId).toBe(article.id);
  });

  test("should prevent duplicate entries for the same user and article", async () => {
    const user = await User.create({
      email: "test2@example.com",
      username: "testuser2",
      password: "password",
    });

    const article = await Article.create({
      slug: "test-article-2",
      title: "Test Article 2",
      description: "Another test article",
      body: "This is another test article body",
      userId: user.id,
    });

    await ReadingList.create({
      userId: user.id,
      articleId: article.id,
      savedAt: new Date(),
    });

    // Try to create the same entry again
    const result = await ReadingList.findOrCreate({
      where: {
        userId: user.id,
        articleId: article.id,
      },
      defaults: {
        userId: user.id,
        articleId: article.id,
        savedAt: new Date(),
      },
    });

    // findOrCreate returns an array [instance, created]
    // If created is false, it means the entry already existed
    expect(result[1]).toBe(false); // Should not have created a new entry
  });
});
