import { Journey, runJourney } from '../../support/journeyRunner';
import regularHoursCompressedFullYearJourney from '../../fixtures/journeys/regular-compressed-full-year.json';
import regularHoursDwpStartingJourney from '../../fixtures/journeys/regular-dpw-starting.json';
import regularHoursHpwLeavingJourney from '../../fixtures/journeys/regular-hpw-leaving.json';

describe('Journey Tests', () => {
    it(regularHoursCompressedFullYearJourney.description, () => {
        runJourney(regularHoursCompressedFullYearJourney as Journey);
    });

    it(regularHoursDwpStartingJourney.description, () => {
        runJourney(regularHoursDwpStartingJourney as Journey);
    });

    it(regularHoursHpwLeavingJourney.description, () => {
        runJourney(regularHoursHpwLeavingJourney as Journey);
    });
});