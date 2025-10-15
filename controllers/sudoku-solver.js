class SudokuSolver {

  validate(puzzleString) {
    if (!puzzleString) return 'Required field missing';
    if (/[^\d\.]/.test(puzzleString)) return 'Invalid characters in puzzle';
    if (puzzleString.length !== 81) return 'Expected puzzle to be 81 characters long';
    return;
  }

  checkRowPlacement(puzzleString, row, column, value) {
    const rows = puzzleString.split("");
    let matrix = [];
    for (let i = 0; i < 9; i++) {
      matrix[i] = rows.slice(9 * i, 9 * (i + 1));
    };

    const row_num = row.charCodeAt(0) - 'A'.charCodeAt(0);

    //Setting the cell to a blank value before checking the row
    matrix[row_num][column - 1] = '.';

    if (matrix[row_num].some(num => parseInt(num) === parseInt(value))) {
      return false;
    } else {
      return true;
    }
  }

  checkColPlacement(puzzleString, row, column, value) {
    const rows = puzzleString.split("");
    let matrix = [];
    for (let i = 0; i < 9; i++) {
      matrix[i] = rows.slice(9 * i, 9 * (i + 1));
    };
    const row_num = row.charCodeAt(0) - 'A'.charCodeAt(0);

    //Setting the cell to a blank value before checking the column
    matrix[row_num][column - 1] = '.';

    let col = [];
    for (let j = 0; j < 9; j++) {
      col[j] = matrix[j][column - 1];
    };


    if (col.some(num => parseInt(num) === parseInt(value))) {
      return false;
    } else {
      return true;
    }

  }

  checkRegionPlacement(puzzleString, row, column, value) {
    const rows = puzzleString.split("");
    let matrix = [];
    for (let i = 0; i < 9; i++) {
      matrix[i] = rows.slice(9 * i, 9 * (i + 1));
    };

    const row_num = row.charCodeAt(0) - 'A'.charCodeAt(0);

    //Setting the cell to a blank value before checking the column
    matrix[row_num][column - 1] = '.';
    
    let region = [];
    let x = column < 4 ? 1 : column < 7 ? 2 : 3;
    let y = row_num < 3 ? 1 : row_num < 6 ? 2 : 3;
    region = [...matrix[3 * (y - 1)].slice(3 * (x - 1), 3 * x), ...matrix[3 * y - 2].slice(3 * (x - 1), 3 * x), ...matrix[3 * y - 1].slice(3 * (x - 1), 3 * x) ];

    if (region.some(num => parseInt(num) === parseInt(value))) {
      return false;
    } else {
      return true;
    }
  }

  solve(puzzleString) {
  
    let pre_solution = "";

    const solving_iteration = sol => {


      const rows = sol.split("");
      let matrix = [];
      for (let i = 0; i < 9; i++) {
        matrix[i] = rows.slice(9 * i, 9 * (i + 1));
      };      

      let row;
      let column;
      
      for (let j = 0; j < 9; j++) {
        row = String.fromCharCode(j + 'A'.charCodeAt(0));
        for (let k = 0; k < 9; k++) {
          column = k + 1;
          if (matrix[j][k] === ".") {
            let pot_values = [];
            for (let h = 1; h <= 9; h++) {
              const row_check_result = this.checkRowPlacement(sol, row, column, h);
              const col_check_result = this.checkColPlacement(sol, row, column, h);
              const region_check_result = this.checkRegionPlacement(sol, row, column, h);
              if (row_check_result && col_check_result && region_check_result) {
                //console.log(h + ' is a potential value');
                pot_values.push(h);
              } else {
                //console.log('No potential values were found');
                continue;
              };
            };
            if (pot_values.length === 1) {
              //console.log('A value was found: ' + pot_values[0])
              matrix[j][k] = pot_values[0];
            };
          } else {
            //console.log('This cell is already completed');
            const row_check_result = this.checkRowPlacement(sol, row, column, matrix[j][k]);
            const col_check_result = this.checkColPlacement(sol, row, column, matrix[j][k]);
            const region_check_result = this.checkRegionPlacement(sol, row, column, matrix[j][k]);
            if (row_check_result && col_check_result && region_check_result) {
              continue;
            } else {
              //console.log('invalid puzzle');
              return false;
            };
            
          };
          
        }
      };
      
       
      let solution = "";
      for (let i = 0; i < 9; i++) {
        solution += matrix[i].join("");
      };

      if (solution === pre_solution ) {
        //console.log('Solution is not changing - A solution cannot be found');
        return false;
      }

      pre_solution = solution;
    
      if (/[\.]/.test(solution)) {
        //console.log('One more iteration needed');
        return solving_iteration(solution);
      } else {
        //console.log('A solution is found!');
        //console.log(solution);
        return solution;
      };
    
    };


    return solving_iteration(puzzleString);


  }
}

module.exports = SudokuSolver;

