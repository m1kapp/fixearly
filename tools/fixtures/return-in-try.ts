declare const log: (e: unknown) => void;

async function loadState(id: string): Promise<string[]> {
  return [id];
}

const decode = async (raw: string) => JSON.parse(raw);

function syncRead(id: string): string[] {
  return [id];
}

export class Store {
  async fetchRemote(id: string): Promise<string[]> {
    return [id];
  }

  #fetchCached = async (id: string) => [id];

  async withFallback(id: string) {
    try {
      return loadState(id);
    } catch (e) {
      log(e);
      return [];
    }
  }

  async viaMethod(id: string) {
    try {
      return this.fetchRemote(id);
    } catch {
      return [];
    }
  }

  async viaPrivateField(id: string) {
    try {
      return this.#fetchCached(id);
    } catch {
      return [];
    }
  }

  async nestedInCatch(raw: string) {
    try {
      try {
        return JSON.parse(raw);
      } catch {
        return decode(raw);
      }
    } catch {
      return null;
    }
  }

  async awaited(id: string) {
    try {
      return await loadState(id);
    } catch {
      return [];
    }
  }

  async rethrows(id: string) {
    try {
      return this.fetchRemote(id);
    } catch (e) {
      log(e);
      throw e;
    }
  }

  async sync(id: string) {
    try {
      return syncRead(id);
    } catch {
      return [];
    }
  }

  syncCaller(id: string) {
    try {
      return loadState(id);
    } catch {
      return Promise.resolve([]);
    }
  }

  async afterTry(id: string) {
    try {
      log(id);
    } catch {
      return [];
    }
    return loadState(id);
  }

  async innerCallback(ids: string[]) {
    try {
      return ids.map((id) => {
        return loadState(id);
      });
    } catch {
      return [];
    }
  }

  async retry(id: string, attempt = 0): Promise<string[]> {
    try {
      return await loadState(id);
    } catch {
      if (attempt < 3) {
        return this.retry(id, attempt + 1);
      }
      return [];
    }
  }
}

export async function fetchWithRetry(id: string, attempt = 0): Promise<string[]> {
  try {
    if (attempt > 0) return fetchWithRetry(id, attempt - 1);
    return [id];
  } catch {
    return [];
  }
}
