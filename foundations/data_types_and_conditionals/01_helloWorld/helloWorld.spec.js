const helloWorld = require('./helloWorld');

// body of test
describe('Hello World', function() {
  // 1st parameter: states what is being tested
  // 2nd parameter: contains the actual test (defined in a lambda function)
  test('says "Hello, World!"', function() {
    expect(helloWorld()).toEqual('Hello, World!');
  });
});
