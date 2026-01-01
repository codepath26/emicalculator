import React, { useState } from "react";

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState();
  const [interestRate, setInterestRate] = useState();
  const [duration, setDuration] = useState();
  const [MonthlyPay, setMonthlyPay] = useState();
  const [totalInterest, setTotalInterest] = useState();
  const [totalPayment, setTotalPayment] = useState();
  const handleEML = (e) => {
    e.preventDefault();
    console.log(loanAmount, interestRate, duration, "reseiufh");

    // not remenber the formula so just taking normal emi calculate;

    const YearlyInterst = (loanAmount * interestRate) / 100;
    const interstwithDuration = YearlyInterst * duration;
    const totalPaymentdetail = +interstwithDuration + +loanAmount;
    console.log(loanAmount, interstwithDuration, totalPaymentdetail, "ewaifj");
    setTotalPayment(totalPaymentdetail);
    const monthlypayment = totalPaymentdetail / (12 * duration);
    setMonthlyPay(monthlypayment);
    setTotalInterest(interstwithDuration);
    // [
    // (1 + interestRate) ** duration / (1 + interestRate) ** (duration - 1)
    // ];
    // console.log(EMI, "gettingEMI");
  };

  // setMonthlyPay();
  // setTotalInterest();
  // setTotalPayment();

  return (
    <div className="w-full h-full border border-red-500">
      <h1 className="flex justify-center items-center p-2 border-b text-2xl font-bold text-purple-900 bg-gray-400">
        EMICalculator
      </h1>

      <div className="w-[90%] h-[95%] flex items-center flex-col mt-5">
        <form
          onSubmit={(e) => handleEML(e)}
          className="flex w-[40%] h-[70%] border items-center border-gray-500 rounded-xl flex-col p-4"
        >
          <div className="mb-3 w-full">
            <label
              htmlFor="loanAmount"
              className="w-full block font-bold text-xl mb-3"
            >
              Loan Amount (Rs.)
            </label>
            <input
              className="border border-gray-500 rounded-md ps-2 py-2"
              type="number"
              onChange={(e) => setLoanAmount(e.target.value)}
              placeholder="Enter Load Amount"
              id="loanAmount"
            />
          </div>
          <div className="mb-3 w-full">
            <label
              htmlFor="InterestRate"
              className="w-full block font-bold text-xl mb-3"
            >
              Annual Interest Rate (%)
            </label>
            <input
              type="number"
              className="border border-gray-500 rounded-md ps-2 py-2"
              onChange={(e) => setInterestRate(e.target.value)}
              placeholder="Enter Interest Rate"
              id="InterestRate"
            />
          </div>
          <div className="mb-3 w-full">
            <label
              htmlFor="duration"
              className="w-full block font-bold text-xl mb-3"
            >
              Loan Term (Years)
            </label>

            <input
              type="number"
              className="border border-gray-500 rounded-md ps-2 py-2"
              onChange={(e) => setDuration(e.target.value)}
              placeholder="Enter Duration of loan"
              id="duration"
            />
          </div>
          <div className="w-full mt-5">
            <button
              type="submit"
              className="bg-purple-600 px-4 py-2 border border-black rounded-xl w-full"
            >
              Calculate
            </button>
          </div>
        </form>
        <div className="w-full flex items-center flex-col">
          <h1 className="text-black font-bold text-3xl my-3">
            Payment Details
          </h1>
          <div className="flex flex-col">
            <h3>
              <span className="text-black text-xl font-bold mr-3">
                Monthly Payment:
              </span>
              {MonthlyPay}
            </h3>
            <h3>
              <span className="text-black text-xl font-bold mr-3">
                Total Payment:
              </span>
              {totalPayment}
            </h3>
            <h3>
              <span className="text-black text-xl font-bold mr-3">
                Total Interest:
              </span>
              {totalInterest}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EMICalculator;
