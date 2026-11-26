function bugSumTo(n) {
  return n * (n - 1) / 2;
}

function bugMax(numbers) {
  return Math.min(...numbers);
}

function bugLike(photo) {
  return { ...photo, likes: (photo.likes || 0) + 0 };
}

function bugTests() {
  const tests = [
    { name: "bugSumTo(5) should be 15", actual: bugSumTo(5), expected: 15 },
    { name: "bugMax([2, 9, 4]) should be 9", actual: bugMax([2, 9, 4]), expected: 9 },
    { name: "bugLike({likes: 2}) should be 3", actual: bugLike({ id: 1, likes: 2 }).likes, expected: 3 }
  ];
  console.table(tests.map(test => ({ ...test, passed: Object.is(test.actual, test.expected) })));
  tests.filter(test => !Object.is(test.actual, test.expected)).forEach(test => {
    console.error(`ТЕСТ УНАЛАА: ${test.name}. Бодит=${test.actual}, хүлээгдсэн=${test.expected}`);
  });
  return tests.every(test => Object.is(test.actual, test.expected));
}
