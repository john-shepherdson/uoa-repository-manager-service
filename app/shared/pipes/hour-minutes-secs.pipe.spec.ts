import { HourMinutesSecsPipe } from './hour-minutes-secs.pipe';

describe('HourMinutesSecsPipe', () => {
  it('create an instance', () => {
    const pipe = new HourMinutesSecsPipe();
    expect(pipe).toBeTruthy();
  });
});
