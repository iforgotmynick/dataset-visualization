import { dataGenerator } from './data-generator';

describe('dataGenerator', () => {
  it('should work', () => {
    expect(dataGenerator()).toEqual('data-generator');
  });
});
