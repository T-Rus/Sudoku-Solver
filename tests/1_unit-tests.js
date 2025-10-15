const chai = require('chai');
const assert = chai.assert;

const Solver = require('../controllers/sudoku-solver.js');
let solver = new Solver();

suite('Unit Tests', () => {
    suite('Logic puzzle validity', () => {
        test('Valid puzzle', () => {
            assert.isUndefined(solver.validate('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..'), 'Result should be undefined');
        });
        test('Invalid character', () => {
            assert.strictEqual(solver.validate('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6.t'), 'Invalid characters in puzzle', 'Result should be the right string');
        });
        test('Incorrect length', () => {
            assert.strictEqual(solver.validate('..9..5.1.85.4....2432......1...69.83.9.....6.62.71.........1945....4.37.4.3..6..'), 'Expected puzzle to be 81 characters long', 'Result should be the right string');
        });
    });

    suite('Logic placement', () => {
        test('Valid row placement', () => {
            assert.isTrue(solver.checkRowPlacement('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..', 'A', '1', '7'), 'Result should be true');
        });
        test('Invalid row placement', () => {
            assert.isNotTrue(solver.checkRowPlacement('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..', 'A', '1', '9'), 'Result should be false');
        });
        test('Valid column placement', () => {
            assert.isTrue(solver.checkColPlacement('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..', 'A', '1', '7'), 'Result should be true');
        });
        test('Invalid column placement', () => {
            assert.isNotTrue(solver.checkColPlacement('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..', 'A', '1', '8'), 'Result should be false');
        });
        test('Valid region placement', () => {
            assert.isTrue(solver.checkRegionPlacement('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..', 'A', '1', '7'), 'Result should be true');
        });
        test('Invalid region placement', () => {
            assert.isNotTrue(solver.checkRegionPlacement('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..', 'A', '1', '8'), 'Result should be false');
        });
    });

    suite('Solver', () => {
        test('Valid puzzle', () => {
            assert.isDefined(solver.solve('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..'), 'Result should be defined');
        });
        test('Invalid puzzle', () => {
            assert.isNotTrue(solver.solve('119..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..'), 'Result should be false');
        });
        test('Incomplete puzzle', () => {
            assert.isString(solver.solve('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..'), 'Result should be a string');
            assert.strictEqual(solver.solve('..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..'), '769235418851496372432178956174569283395842761628713549283657194516924837947381625', 'Resulting solution should be correct');
        });
    });
});
