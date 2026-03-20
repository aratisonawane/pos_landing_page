export const setLocalStorage = (key, value, days = 5) => {
  const now = new Date();

  const expiryTime = now.getTime() + days * 24 * 60 * 60 * 1000;

  const item = {
    value: value,
    expiry: expiryTime,
  };

  if (value === undefined) return;

  localStorage.setItem(key, JSON.stringify(value));
};

export const getLocalStorageSafe = (key, fallback = null) => {
  try {
    const itemStr = localStorage.getItem(key);

    if (!itemStr) {
      return null;
    }

    const item = JSON.parse(itemStr);
    const now = new Date();

    if (now.getTime() > item.expiry) {
      // If expired, delete the item from storage and return null
      localStorage.removeItem(key);
      return null;
    }

    return item ?? fallback;
  } catch {
    return fallback;
  }
};

export const removeLocalStorage = (key) => {
  localStorage.removeItem(key);
};

export const clearLocalStorage = () => {
  localStorage.clear();
};
