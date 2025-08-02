export const swap = (arr, i, j) => {
  [arr[i], arr[j]] = [arr[j], arr[i]];
};

export function* bubbleSort(arr) {
  const a = [...arr];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      if (a[j] > a[j + 1]) {
        swap(a, j, j + 1);
        yield [...a];
      }
    }
  }
}

export function* selectionSort(arr) {
  const a = [...arr];
  for (let i = 0; i < a.length; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      if (a[j] < a[min]) min = j;
    }
    if (i !== min) {
      swap(a, i, min);
      yield [...a];
    }
  }
}

export function* insertionSort(arr) {
  const a = [...arr];
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0 && a[j] < a[j - 1]) {
      swap(a, j, j - 1);
      yield [...a];
      j--;
    }
  }
}

export function* mergeSort(arr) {
  function* mergeSortHelper(a, l, r) {
    if (l >= r) return;
    const mid = Math.floor((l + r) / 2);
    yield* mergeSortHelper(a, l, mid);
    yield* mergeSortHelper(a, mid + 1, r);
    let merged = [], i = l, j = mid + 1;
    while (i <= mid && j <= r) {
      if (a[i] < a[j]) merged.push(a[i++]);
      else merged.push(a[j++]);
    }
    while (i <= mid) merged.push(a[i++]);
    while (j <= r) merged.push(a[j++]);
    for (let k = 0; k < merged.length; k++) {
      a[l + k] = merged[k];
      yield [...a];
    }
  }
  const a = [...arr];
  yield* mergeSortHelper(a, 0, a.length - 1);
}

export function* quickSort(arr) {
  function* quickSortHelper(a, low, high) {
    if (low < high) {
      let pivot = a[high];
      let i = low;
      for (let j = low; j < high; j++) {
        if (a[j] < pivot) {
          swap(a, i, j);
          yield [...a];
          i++;
        }
      }
      swap(a, i, high);
      yield [...a];
      yield* quickSortHelper(a, low, i - 1);
      yield* quickSortHelper(a, i + 1, high);
    }
  }
  const a = [...arr];
  yield* quickSortHelper(a, 0, a.length - 1);
}

export function* heapSort(arr) {
  const a = [...arr];
  const heapify = function* (n, i) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;

    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;

    if (largest !== i) {
      swap(a, i, largest);
      yield [...a];
      yield* heapify(n, largest);
    }
  };

  const n = a.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    swap(a, 0, i);
    yield [...a];
    yield* heapify(i, 0);
  }
}
