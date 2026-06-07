# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: bookStore.spec.js >> Verify Login and Books Page DashBoard on local Chrome
- Location: tests/bookStore.spec.js:7:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[text()=\'logout\']')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
      - img [ref=e5]
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e14] [cursor=pointer]:
        - generic [ref=e15]:
          - img [ref=e17]
          - text: Elements
        - img [ref=e22]
      - generic [ref=e26] [cursor=pointer]:
        - generic [ref=e27]:
          - img [ref=e29]
          - text: Forms
        - img [ref=e35]
      - generic [ref=e39] [cursor=pointer]:
        - generic [ref=e40]:
          - img [ref=e42]
          - text: Alerts, Frame & Windows
        - img [ref=e47]
      - generic [ref=e51] [cursor=pointer]:
        - generic [ref=e52]:
          - img [ref=e54]
          - text: Widgets
        - img [ref=e60]
      - generic [ref=e64] [cursor=pointer]:
        - generic [ref=e65]:
          - img [ref=e67]
          - text: Interactions
        - img [ref=e72]
      - generic [ref=e74]:
        - generic [ref=e76] [cursor=pointer]:
          - generic [ref=e77]:
            - img [ref=e79]
            - text: Book Store Application
          - img [ref=e84]
        - list [ref=e87]:
          - listitem [ref=e88] [cursor=pointer]:
            - link "Login" [ref=e89]:
              - /url: /login
              - img [ref=e90]
              - text: Login
          - listitem [ref=e92] [cursor=pointer]:
            - link "Book Store" [ref=e93]:
              - /url: /books
              - img [ref=e94]
              - text: Book Store
          - listitem [ref=e96] [cursor=pointer]:
            - link "Profile" [ref=e97]:
              - /url: /profile
              - img [ref=e98]
              - text: Profile
          - listitem [ref=e100] [cursor=pointer]:
            - link "Book Store API" [ref=e101]:
              - /url: /swagger
              - img [ref=e102]
              - text: Book Store API
    - generic [ref=e105]:
      - generic [ref=e106]:
        - generic [ref=e108]: "Books :"
        - generic [ref=e109]:
          - generic [ref=e110]: "User Name :"
          - generic [ref=e111]: abcxyz
          - button "Logout" [ref=e112] [cursor=pointer]
        - generic [ref=e114]:
          - textbox "Type to search" [ref=e115]
          - button [ref=e116] [cursor=pointer]:
            - img [ref=e117]
      - generic [ref=e119]:
        - table [ref=e120]:
          - rowgroup [ref=e121]:
            - row "Image Title Author Publisher Action" [ref=e122]:
              - columnheader "Image" [ref=e123]:
                - generic [ref=e124]: Image
              - columnheader "Title" [ref=e125] [cursor=pointer]:
                - generic [ref=e126]: Title
              - columnheader "Author" [ref=e127] [cursor=pointer]:
                - generic [ref=e128]: Author
              - columnheader "Publisher" [ref=e129] [cursor=pointer]:
                - generic [ref=e130]: Publisher
              - columnheader "Action" [ref=e131]:
                - generic [ref=e132]: Action
          - rowgroup
        - generic [ref=e134]:
          - button "Previous" [disabled]
          - generic [ref=e135]: Page 1 of 0
          - button "Next" [disabled]
      - generic [ref=e136]:
        - button "Go To Book Store" [ref=e138] [cursor=pointer]
        - button "Delete Account" [ref=e140] [cursor=pointer]
        - button "Delete All Books" [ref=e142] [cursor=pointer]
  - contentinfo [ref=e149]:
    - generic [ref=e150]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | class BooksPage{
  2  | 
  3  |     constructor(page) {
  4  |         this.page=page;
  5  |         this.userNameLabel=page.locator("//label[@id='userName-value']");
  6  |         this.logoutButton=page.locator("//button[text()='logout']");
  7  | 
  8  |     }
  9  | 
  10 |     //Verify the logged in user name label
  11 |     async getUserNameText(){
  12 |         return await this.userNameLabel.textContent();
  13 |     }
  14 | 
  15 |     //Verify the login butto is visible
  16 |     async getLogOutButtonTitle(){
> 17 |         return await this.logoutButton.textContent();
     |                                        ^ Error: locator.textContent: Test timeout of 30000ms exceeded.
  18 |     }
  19 | }
  20 | module.exports= { BooksPage };
```