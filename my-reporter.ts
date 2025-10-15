import type { Reporter, FullResult } from '@playwright/test/reporter';

export default class MyReporter implements Reporter {
  async onExit(): Promise<void> {
    // start a server, or ref() the process in any other way
    setTimeout(() => {}, 1000 * 1000);
    // Pause the exit, the same way Playwright's HTML reporter does.
    await new Promise(resolve => { });
  }

  printsToStdio() {
    return false;
  }
}

export default MyReporter;

