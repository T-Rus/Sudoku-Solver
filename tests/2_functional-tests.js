const chai = require("chai");
const chaiHttp = require('chai-http');
const assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

suite('Functional Tests', () => {
    suite('Solve function tests', () => {
        test('Valid puzzle', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/solve')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isString(res.body.solution, 'Result should be a string');
                    assert.strictEqual(res.body.solution, '769235418851496372432178956174569283395842761628713549283657194516924837947381625', 'Resulting solution should be correct');
                    done();
                });

        });
        test('Missing puzzle', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/solve')
                .send({
                    puzzle: ''
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isString(res.body.error, 'Result should be a string');
                    assert.strictEqual(res.body.error, 'Required field missing', 'Response error should be correct');
                    done();
                });
        });
        test('Invalid character', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/solve')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6.t'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isString(res.body.error, 'Result should be a string');
                    assert.strictEqual(res.body.error, 'Invalid characters in puzzle', 'Response error should be correct');
                    done();
                });
        });
        test('Incorrect length', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/solve')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71.........1945....4.37.4.3..6..'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isString(res.body.error, 'Result should be a string');
                    assert.strictEqual(res.body.error, 'Expected puzzle to be 81 characters long', 'Response error should be correct');
                    done();
                });
        });
        test('Invalid puzzle', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/solve')
                .send({
                    puzzle: '119..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isString(res.body.error, 'Result should be a string');
                    assert.strictEqual(res.body.error, 'Puzzle cannot be solved', 'Response error should be correct');
                    done();
                });
        });
    });

    suite('Check function tests', () => {
        test('All fields', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/check')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..',
                    coordinate: 'A1',
                    value: '7'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isTrue(res.body.valid,'Response error should be true');
                    assert.isUndefined(res.body.conflict, 'Result should be a undefined');
                    done();
                });
        });
        test('Single placement conflict', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/check')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..',
                    coordinate: 'A1',
                    value: '6'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isNotTrue(res.body.valid,'Response error should be false');
                    assert.isArray(res.body.conflict, 'Result should be an array');
                    assert.include(res.body.conflict, 'column', 'Response conflict should be column');
                    done();
                });
        });
        test('Multiple placement conflicts', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/check')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..',
                    coordinate: 'A1',
                    value: '8'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isNotTrue(res.body.valid,'Response error should be false');
                    assert.isArray(res.body.conflict, 'Result should be an array');
                    assert.include(res.body.conflict, 'column', 'Response conflict should be column');
                    assert.include(res.body.conflict, 'region', 'Response conflict should be region');
                    done();
                });
        });
        test('All placement conflicts', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/check')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..',
                    coordinate: 'A1',
                    value: '5'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isNotTrue(res.body.valid,'Response error should be false');
                    assert.isArray(res.body.conflict, 'Result should be an array');
                    assert.include(res.body.conflict, 'row', 'Response conflict should be row');
                    assert.include(res.body.conflict, 'column', 'Response conflict should be column');
                    assert.include(res.body.conflict, 'region', 'Response conflict should be region');
                    done();
                });
        });
        test('Missing required fields', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/check')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..',
                    coordinate: '',
                    value: '7'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isString(res.body.error, 'Result should be a string');
                    assert.strictEqual(res.body.error, 'Required field(s) missing', 'Response error should be correct');
                    done();
                });
        });
        test('Invalid characters', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/check')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.TE..6.62.71...9......1945....4.37.4.3..6..',
                    coordinate: 'A1',
                    value: '7'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isString(res.body.error, 'Result should be a string');
                    assert.strictEqual(res.body.error, 'Invalid characters in puzzle', 'Response error should be correct');
                    done();
                });
        });
        test('Incorrect length', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/check')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71.........1945....4.37.4.3..6..',
                    coordinate: 'A1',
                    value: '7'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isString(res.body.error, 'Result should be a string');
                    assert.strictEqual(res.body.error, 'Expected puzzle to be 81 characters long', 'Response error should be correct');
                    done();
                });
        });
        test('Invalid placement coordinate', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/check')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..',
                    coordinate: '88',
                    value: '7'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isString(res.body.error, 'Result should be a string');
                    assert.strictEqual(res.body.error, 'Invalid coordinate', 'Response error should be correct');
                    done();
                });
        });
        test('Invalid placemment value', done => {
            chai
                .request(server)
                .keepOpen()
                .post('/api/check')
                .send({
                    puzzle: '..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..',
                    coordinate: 'A1',
                    value: 'value'
                })
                .end(function (err, res) {
                    assert.equal(res.status, 200, 'Response status should be 200');
                    assert.equal(res.type, 'application/json', 'Response content type should be application/json');
                    assert.isString(res.body.error, 'Result should be a string');
                    assert.strictEqual(res.body.error, 'Invalid value', 'Response error should be correct');
                    done();
                });
        });
    });
});

