import React from 'react';
import './App.css';

class TaxCalculatorClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      basicPay: '',
      salaryDetails: null,
      grade: '',
      bonus: null
    };
  }

  calculateSalary = () => {
    const basic = parseFloat(this.state.basicPay);
    
    if (isNaN(basic) || basic <= 0) {
      alert('Please enter a valid Basic Pay amount');
      return;
    }

    const da = basic * 0.30;
    const hra = basic * 0.10;
    const specialAllowance = basic * 0.05;
    const totalSalary = basic + da + hra + specialAllowance;

    this.setState({
      salaryDetails: {
        basic,
        da,
        hra,
        specialAllowance,
        totalSalary
      },
      grade: '',
      bonus: null
    });
  };

  checkGrade = () => {
    if (!this.state.salaryDetails) {
      alert('Please calculate salary first');
      return;
    }

    const { totalSalary } = this.state.salaryDetails;
    let employeeGrade = '';

    if (totalSalary >= 10000 && totalSalary <= 20000) {
      employeeGrade = 'A';
    } else if (totalSalary >= 20001 && totalSalary <= 30000) {
      employeeGrade = 'B';
    } else if (totalSalary >= 30001 && totalSalary <= 40000) {
      employeeGrade = 'C';
    } else if (totalSalary > 40000) {
      employeeGrade = 'EXC';
    } else {
      employeeGrade = 'Below Grade Range';
    }

    this.setState({ grade: employeeGrade });
  };

  calculateBonus = () => {
    if (!this.state.salaryDetails) {
      alert('Please calculate salary first');
      return;
    }

    if (!this.state.grade) {
      alert('Please check grade first');
      return;
    }

    const { basic } = this.state.salaryDetails;
    let bonusPercentage = 0;

    switch (this.state.grade) {
      case 'A':
        bonusPercentage = 0.15;
        break;
      case 'B':
        bonusPercentage = 0.12;
        break;
      case 'C':
        bonusPercentage = 0.06;
        break;
      case 'EXC':
        bonusPercentage = 0.05;
        break;
      default:
        bonusPercentage = 0;
    }

    const bonusAmount = basic * bonusPercentage;
    this.setState({
      bonus: {
        percentage: bonusPercentage * 100,
        amount: bonusAmount
      }
    });
  };

  resetAll = () => {
    this.setState({
      basicPay: '',
      salaryDetails: null,
      grade: '',
      bonus: null
    });
  };

  render() {
    return (
      <div
        className="App"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/program-bg.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="container">
          <h1>Employee Tax & Salary Calculator</h1>
          <p className="subtitle">Class Component Implementation</p>

          <div className="input-section">
            <div className="input-group">
              <label htmlFor="basicPay">Basic Pay (₹):</label>
              <input
                id="basicPay"
                type="number"
                value={this.state.basicPay}
                onChange={(e) => this.setState({ basicPay: e.target.value })}
                placeholder="Enter Basic Pay"
                min="1"
              />
              <button onClick={this.calculateSalary} className="calculate-btn">
                Calculate Salary
              </button>
            </div>
          </div>

          {this.state.salaryDetails && (
            <div className="salary-details">
              <h2>Salary Breakdown</h2>
              <div className="breakdown-grid">
                <div className="breakdown-item">
                  <span className="label">Basic Pay:</span>
                  <span className="value">₹{this.state.salaryDetails.basic.toFixed(2)}</span>
                </div>
                <div className="breakdown-item">
                  <span className="label">DA (30%):</span>
                  <span className="value">₹{this.state.salaryDetails.da.toFixed(2)}</span>
                </div>
                <div className="breakdown-item">
                  <span className="label">HRA (10%):</span>
                  <span className="value">₹{this.state.salaryDetails.hra.toFixed(2)}</span>
                </div>
                <div className="breakdown-item">
                  <span className="label">Special Allowance (5%):</span>
                  <span className="value">₹{this.state.salaryDetails.specialAllowance.toFixed(2)}</span>
                </div>
                <div className="breakdown-item total">
                  <span className="label">Total Salary:</span>
                  <span className="value">₹{this.state.salaryDetails.totalSalary.toFixed(2)}</span>
                </div>
              </div>

              <div className="action-buttons">
                <button onClick={this.checkGrade} className="grade-btn">
                  Check Grade
                </button>
                <button onClick={this.calculateBonus} className="bonus-btn">
                  Calculate Bonus
                </button>
              </div>

              {this.state.grade && (
                <div className="grade-section">
                  <h3>Employee Grade: <span className={`grade-${this.state.grade}`}>{this.state.grade}</span></h3>
                  <div className="grade-info">
                    <p>Salary Range: ₹{this.getGradeRange(this.state.grade)}</p>
                  </div>
                </div>
              )}

              {this.state.bonus && (
                <div className="bonus-section">
                  <h3>Bonus Calculation</h3>
                  <div className="bonus-details">
                    <p>Grade {this.state.grade}: {this.state.bonus.percentage}% of Basic Pay</p>
                    <p className="bonus-amount">Bonus Amount: ₹{this.state.bonus.amount.toFixed(2)}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="rules-section">
            <h3>Calculation Rules:</h3>
            <div className="rules-grid">
              <div className="rule">
                <h4>Allowances:</h4>
                <ul>
                  <li>DA = 30% of Basic Pay</li>
                  <li>HRA = 10% of Basic Pay</li>
                  <li>Special Allowance = 5% of Basic Pay</li>
                </ul>
              </div>
              <div className="rule">
                <h4>Grade System:</h4>
                <ul>
                  <li>A: ₹10,000 - ₹20,000</li>
                  <li>B: ₹20,001 - ₹30,000</li>
                  <li>C: ₹30,001 - ₹40,000</li>
                  <li>EXC: Above ₹40,000</li>
                </ul>
              </div>
              <div className="rule">
                <h4>Bonus Rates:</h4>
                <ul>
                  <li>Grade A: 15% of Basic</li>
                  <li>Grade B: 12% of Basic</li>
                  <li>Grade C: 6% of Basic</li>
                  <li>Grade EXC: 5% of Basic</li>
                </ul>
              </div>
            </div>
          </div>

          <button onClick={this.resetAll} className="reset-btn">
            Reset All
          </button>
        </div>
      </div>
    );
  }

  getGradeRange(grade) {
    switch (grade) {
      case 'A': return '10,000 - 20,000';
      case 'B': return '20,001 - 30,000';
      case 'C': return '30,001 - 40,000';
      case 'EXC': return 'Above 40,000';
      default: return 'N/A';
    }
  }
}

export default TaxCalculatorClass;