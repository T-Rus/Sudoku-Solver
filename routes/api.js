'use strict';

const SudokuSolver = require('../controllers/sudoku-solver.js');

module.exports = function (app) {
  
  let solver = new SudokuSolver();

  app.route('/api/check')
    .post((req, res) => {
      try {
        
        if (!req.body.puzzle || !req.body.coordinate || !req.body.value) {
          return res.json({ error: 'Required field(s) missing' })
        };

        if (!/^[A-I][1-9]$/.test(req.body.coordinate)) {
          return res.json({ error: 'Invalid coordinate' })
        };

        if (!/^[1-9]$/.test(req.body.value)) {
          return res.json({ error: 'Invalid value' })
        };

        const val_result = solver.validate(req.body.puzzle);
        if (val_result) {
          return res.json({ error: val_result })
        };
        
        const row = req.body.coordinate[0];
        const column = req.body.coordinate[1];
        //console.log('Checking value ' + req.body.value + ' on coordinate ' + row + column);
        const row_check_result = solver.checkRowPlacement(req.body.puzzle, row, column, req.body.value);
        const col_check_result = solver.checkColPlacement(req.body.puzzle, row, column, req.body.value);
        const region_check_result = solver.checkRegionPlacement(req.body.puzzle, row, column, req.body.value);
        
        

        if (row_check_result && col_check_result && region_check_result) {
          res.json({ valid: true })
        } else {
          const response = {
            valid: false,
            conflict: []
          };
        
          if (!row_check_result) {
            response.conflict.push('row')
          };
          if (!col_check_result) {
            response.conflict.push('column')
          };
          if (!region_check_result) {
            response.conflict.push('region')
          };
          res.json(response);
        };
        
      } catch (err) {
        console.log('error');
        res.status(500).json({ error: 'Server error', details: err.message });
      }
    });
    
  app.route('/api/solve')
    .post((req, res) => {
      try {
        const val_result = solver.validate(req.body.puzzle);
        if (val_result) {
          res.json({ error: val_result })
        } else {
          //console.log('valid input');
          const solution = solver.solve(req.body.puzzle);
          if (!solution) {
            return res.json({ error: 'Puzzle cannot be solved' });
          };
          res.json({ solution: solution});
        };
      } catch (err) {
        console.log('error');
        res.status(500).json({ error: 'Server error', details: err.message });
      }


    });
};
