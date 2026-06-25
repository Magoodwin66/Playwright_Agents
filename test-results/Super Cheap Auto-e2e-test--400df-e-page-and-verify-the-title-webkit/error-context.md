# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Super Cheap Auto\e2e\test\home.spec.ts >> Super Cheap Auto home page >> should navigate to the Super Cheap Auto home page and verify the title
- Location: Super Cheap Auto\e2e\test\home.spec.ts:5:7

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://supercheapauto.com.au/", waiting until "load"

```

# Test source

```ts
  1  | import { Page } from '@playwright/test';
  2  | 
  3  | export class BasePage {
  4  |   readonly page: Page;
  5  | 
  6  |   constructor(page: Page) {
  7  |     this.page = page;
  8  |   }
  9  | 
  10 |   async goto(url: string) {
> 11 |     await this.page.goto(url);
     |                     ^ Error: page.goto: Target page, context or browser has been closed
  12 |   }
  13 | 
  14 |   async title(): Promise<string> {
  15 |     return this.page.title();
  16 |   }
  17 | }
  18 | 
```