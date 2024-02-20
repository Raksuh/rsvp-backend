export const toSort = (arr = []) => {
  const sort = arr.reduce((acc, currentValue, index, array) => {
    if (index % 2 === 0) {
      acc[currentValue] = array[index + 1];
    }
    return acc;
  }, {});

  return sort;
};

export const toRange = (range = []) => {
  if (!range || range.length <= 0) {
    return { start: 0, limit: 10 };
  }

  const start = range[0];
  const end = range[1] - range[0] + 1;

  return { start, end };
};
