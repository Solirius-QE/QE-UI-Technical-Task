import { runJourney } from '../../support/journeyRunner';
import { regularCompressedFullYear } from '../../fixtures/journeys/regular-compressed-full-year';
import { regularDpwStarting } from '../../fixtures/journeys/regular-dpw-starting';
import { regularHpwLeaving } from '../../fixtures/journeys/regular-hpw-leaving';
import { irregularShiftsFullYear } from '../../fixtures/journeys/irregular-shifts-full-year';

describe('Journey Tests', () => {
    it(regularCompressedFullYear.description, () => {
        runJourney(regularCompressedFullYear);
    });

    it(regularDpwStarting.description, () => {
        runJourney(regularDpwStarting);
    });

    it(regularHpwLeaving.description, () => {
        runJourney(regularHpwLeaving);
    });

    it(irregularShiftsFullYear.description, () => {
        runJourney(irregularShiftsFullYear);
    });

});