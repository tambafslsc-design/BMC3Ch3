export interface Question {
  questionNumber: number;
  reference: string;
  text: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  answer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export const questions: Question[] = [
  {
    questionNumber: 1,
    reference: "BAFS600C3Ch3-1",
    text: "Which of the following about return on investment is/are correct?\n\n(1) Dividend is the only type of return on investment.\n(2) A positive return means the beginning price is lower than the ending price.\n(3) Return cannot be negative if the investment risk is low.",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(2) and (3) only"
    },
    answer: "B",
    explanation: "(1) is incorrect. Besides dividends, return can also refer to the capital gains and interest earned from investments. (2) is correct. A positive return means the ending price of investment is higher than its beginning price. (3) is incorrect. A low investment risk does not guarantee a return. When there is a loss, the return is negative."
  },
  {
    questionNumber: 2,
    reference: "BAFS600C3Ch3-2",
    text: "Which of the following regarding risks is/are correct?\n\n(1) Risks refer to the uncertainty of outcome.\n(2) When choosing among investments with similar expected returns, investors prefer the ones with lower risks.\n(3) No one prefers risks when making their investment choices.",
    options: {
      A: "(1) only",
      B: "(1) and (2) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "B",
    explanation: "(1) is correct. By definition, risk is the uncertainty of outcome. (2) is correct. When choosing among investments with similar expected returns, investors will prefer the ones with the lowest risks. This is called \"risk averse\". (3) is incorrect. High risk may bring high return. Although people are generally risk averse, some would prefer having a higher chance to gain more."
  },
  {
    questionNumber: 3,
    reference: "BAFS600C3Ch3-3",
    text: "Which of the following is correct regarding risk and return?",
    options: {
      A: "People prefer depositing because there are no risks but exists only a low stable return.",
      B: "The risk in stock investment is high but the expected return is low.",
      C: "All people are willing to bear higher risks in order to get a higher return.",
      D: "Different people have different willingness towards risking for a higher return."
    },
    answer: "D",
    explanation: "People's risk tolerance levels differ. Some may be willing to bear more risks in order to get a higher return but some may not. A is incorrect. There are low risks but not no risks in deposits. B is incorrect. The risk in stock is higher and the potential return is also higher. C is incorrect. Different people have different willingness towards risk and return."
  },
  {
    questionNumber: 4,
    reference: "BAFS600C3Ch3-4",
    text: "Joseph is a secondary 4 student. He has just earned $5,000 from his summer job. He plans to use the money to pay his tutorial fees one year later. If he wants to keep the principal and get some returns through investment, which of the following will Joseph choose?",
    options: {
      A: "time deposit",
      B: "preference shares",
      C: "warrants",
      D: "current account"
    },
    answer: "A",
    explanation: "Given that Joseph would like to keep his principal and has a short investment time limit, it is appropriate for him to invest in financial products with the lowest risk. Thus, time deposits are suitable for him. B is incorrect. Joseph is likely to suffer a loss from shares given his short investment time frame. C is incorrect. The risk of investing in warrants is very high. D is incorrect. Joseph cannot earn any interests in current accounts."
  },
  {
    questionNumber: 5,
    reference: "BAFS600C3Ch3-5",
    text: "Which of the following has/have the highest risk?",
    options: {
      A: "government bonds",
      B: "shares issued by small companies",
      C: "shares issued by large corporations",
      D: "savings deposit"
    },
    answer: "B",
    explanation: "B is correct. As shares are not redeemable and small companies have a higher risk of liquidation, it is the most risky option. A is incorrect. Government bonds are redeemable on the due date and are of low risk. C is incorrect. Large corporations have larger scales of operation and thus a lower risk of liquidation than small companies. D is incorrect. Savings deposit is of very low risk."
  },
  {
    questionNumber: 6,
    reference: "BAFS600C3Ch3-6",
    text: "Which of the following statements about risk and return are correct?\n\n(1) Financial products with higher return usually require higher risks of investments.\n(2) Higher risks of investment do not necessarily yield higher return.\n(3) In real life, risk and return are always positively related.",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "A",
    explanation: "(1) is correct. To generate a higher return, investors usually need to invest in financial products with higher risk. (2) is correct. Even if the investors invest in financial products with higher risks, they may not yield higher returns but suffer losses. (3) is incorrect. In some emerging markets, the positive relationship between risk and return does not always hold."
  },
  {
    questionNumber: 7,
    reference: "BAFS600C3Ch3-7",
    text: "Which of the following are possible financial goals of an individual?\n\n(1) maximise wealth\n(2) maximise tax paid to the government\n(3) maximise retirement income",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "B",
    explanation: "(1) is correct. Among different financial goals, the most common one is to maximise one's wealth. (2) is incorrect. Individuals would like to minimise rather than maximise the tax paid to the government. (3) is correct. People need to consider their post-retirement consumption needs."
  },
  {
    questionNumber: 8,
    reference: "BAFS600C3Ch3-8",
    text: "Which of the following are possible financial goals of young singles?\n\n(1) repay credit card debts\n(2) create and accumulate wealth\n(3) save for marriage",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "D",
    explanation: "(1) is correct. Young singles will have credit card debts if they have over-consumption problems. (2) is correct. Young singles start accumulating wealth through working, saving and investing. (3) is correct. Young singles will start saving for marriage since it incurs a large amount of expenses."
  },
  {
    questionNumber: 9,
    reference: "BAFS600C3Ch3-9",
    text: "Tommy is a construction worker aged 35. He is married with two young children and plans to buy a flat four years later. The following are his major financial needs EXCEPT",
    options: {
      A: "taking out insurance protection",
      B: "saving for children's educational expenses",
      C: "preparing for medical expenses",
      D: "saving for major purchases"
    },
    answer: "C",
    explanation: "He is considered young and has no intention of retiring at this moment. Thus, he needs not save for medical expenses at such an early stage. A is incorrect. Insurance is taken out to protect his earning abilities. B is incorrect. Since he has two children, he needs to save for their educational expenses. D is incorrect. He needs to save for major purchases as he plans to buy a flat."
  },
  {
    questionNumber: 10,
    reference: "BAFS600C3Ch3-10",
    text: "Jeffrey, aged 28, is single and working in a long-established IT company. He plans to resign to establish his own business. Mr. Lee, aged 63, is the employer of Jeffrey and has three grown-up children. He wants to retire and invites Jeffrey to take over his company. Which of the following are major financial needs of Jeffrey?\n\n(1) insure on earning abilities\n(2) create and accumulate wealth\n(3) plan for his investments",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "D",
    explanation: "(1) and (2) are correct. Jeffrey is a young single. He needs to work for many years till retirement. Thus, it is important for him to take out insurance to ensure his earning abilities and accumulate wealth. (3) is correct. Jeffrey also needs to plan for his investments by utilising his capital to achieve his financial goals like setting up his own business."
  },
  {
    questionNumber: 11,
    reference: "BAFS600C3Ch3-11",
    text: "Jeffrey, aged 28, is single and working in a long-established IT company. He plans to resign to establish his own business. Mr. Lee, aged 63, is the employer of Jeffrey and has three grown-up children. He wants to retire and invites Jeffrey to take over his company. Which of the following is/are Mr. Lee's major financial need(s)?\n\n(1) insure on earning abilities\n(2) save for retirement\n(3) plan for his children's educational expenses",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(2) and (3) only"
    },
    answer: "B",
    explanation: "(1) is incorrect while (2) is correct. As Mr. Lee is going to retire, his major financial needs do not include protecting his earning ability. The most important financial need for him at this stage is to save for retirement. (3) is incorrect. Mr. Lee’s children have grown up already."
  },
  {
    questionNumber: 12,
    reference: "BAFS600C3Ch3-12",
    text: "Jeffrey, aged 28, is single and working in a long-established IT company. He plans to resign to establish his own business. Mr. Lee, aged 63, is the employer of Jeffrey and has three grown-up children. He wants to retire and invites Jeffrey to take over his company. Which of the following statements about Mr. Lee's personal financial planning are correct?\n\n(1) At the stage of retirement, he may need to liquidate his assets to pay for his daily expenditure.\n(2) Financial planning helps him prevent his living standard from declining.\n(3) His personal need for insurance gradually decreases at this stage.",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "A",
    explanation: "(1) is correct. Mr. Lee may not have sufficient income to pay for his daily expenditures after retirement. He thus needs to liquidate his personal assets. (2) is correct. Implementing financial planning helps Mr. Lee cope with shortage of cash. (3) is incorrect. Mr. Lee’s personal need for insurance refers to medical insurance mainly. He may have more medical expenses when becoming old."
  },
  {
    questionNumber: 13,
    reference: "BAFS600C3Ch3-13",
    text: "Which of the following people is/are exempted from joining an MPF scheme?\n\n(1) security guards\n(2) self-employed hawkers\n(3) self-employed taxi drivers",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(2) and (3) only"
    },
    answer: "B",
    explanation: "(1) is incorrect. Security guards are required to join the MPF scheme. (2) is correct while (3) is incorrect. All self-employed persons except self-employed hawkers are required to join the MPF scheme."
  },
  {
    questionNumber: 14,
    reference: "BAFS600C3Ch3-14",
    text: "Which of the following descriptions about the Mandatory Provident Fund (MPF) scheme is correct?",
    options: {
      A: "Employees enrolled in the scheme can withdraw their accrued benefits at the age of 60.",
      B: "All employees under the MPF system are required to contribute at least 5% of their income.",
      C: "The losses of investments in the fund are not borne by the employees because employees cannot manage the funds by themselves.",
      D: "Employees covered by the MPF system can choose among funds provided under the scheme."
    },
    answer: "D",
    explanation: "Employees have the freedom to choose the funds in which they would like to invest. A is incorrect. Employees can only withdraw their accrued benefits at the age of 65 (except early retirement at 60). B is incorrect. Employees with a monthly salary of HK$7,100 or below need not contribute. C is incorrect. Losses suffered from investments are borne by employees."
  },
  {
    questionNumber: 15,
    reference: "BAFS600C3Ch3-15",
    text: "Which of the following individuals are required to join the MPF scheme?\n\n(1) a domestic helper whose salary is $7,150\n(2) a construction worker who has been working in MTR for 2 weeks\n(3) a full-time shop assistant whose salary is 7,100.",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(2) and (3) only"
    },
    answer: "B",
    explanation: "(1) is incorrect. Domestic helpers are exempted. (2) is correct. Workers in construction and catering industries are required to join the MPF scheme regardless of their employment period. (3) is incorrect. Employees who are employed for a period of fewer than 60 days are not required to enrol (except for construction and catering industries)."
  },
  {
    questionNumber: 16,
    reference: "BAFS600C3Ch3-16",
    text: "Which of the following statements about the MPF system is/are correct?\n\n(1) Employees covered by the scheme can transfer their accrued benefits to another scheme of their choice once every two years.\n(2) Employees need not make a compulsory contribution on relevant monthly income in excess of HK$30,000.\n(3) Employees who are employed for a period of not fewer than 60 days are all required to enrol in the scheme.",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(2) and (3) only"
    },
    answer: "B",
    explanation: "(1) is incorrect. Employees can transfer their accrued benefits once every year. (2) is correct. According to regulations, employees with income over HK$30,000 need not make a compulsory contribution on the excess amount. (3) is incorrect. Some persons are exempted (e.g. domestic helpers)."
  },
  {
    questionNumber: 17,
    reference: "BAFS600C3Ch3-17",
    text: "Jacky, aged 35, is a part-time salesman being employed by a company for three months. His monthly salary is HK$7,000. Jacky is ________ to enrol in the Mandatory Provident Fund scheme because ________.",
    options: {
      A: "required . . . he has been continuously employed for a period of not fewer than 60 days",
      B: "required . . . he works in Hong Kong",
      C: "not required . . . his salary is lower than HK$7,100",
      D: "not required . . . he works as a salesman on a part-time basis"
    },
    answer: "A",
    explanation: "As long as Jacky has been employed for a continuous period of not fewer than 60 days, he is required to join the MPF scheme. He is not required to contribute to his account but his employer has to."
  },
  {
    questionNumber: 18,
    reference: "BAFS600C3Ch3-18",
    text: "Jacky, aged 35, is a part-time salesman being employed by a company for three months. His monthly salary is HK$7,000. Which of the following statements are correct?\n\n(1) Jacky needs not make any contribution to the MPF scheme.\n(2) If Jacky becomes a self-employed person, he is not required to join the MPF scheme.\n(3) If Jacky decides to depart from Hong Kong permanently, he can get back his accrued benefits before he is aged 65.",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "B",
    explanation: "(1) is correct. Given that Jacky’s salary is lower than HK$7,100, he needs not make a mandatory contribution. (2) is incorrect. All self-employed persons except hawkers are required to join. (3) is correct. Permanent departure from Hong Kong allows an early withdrawal."
  },
  {
    questionNumber: 19,
    reference: "BAFS600C3Ch3-19",
    text: "Under which of the following conditions can MPF scheme members withdraw their accrued benefits?\n\n(1) early retirement at the age of 60\n(2) total incapacity due to an industrial accident\n(3) an investment failure in the MPF scheme",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "A",
    explanation: "(1) and (2) are correct according to the regulations of the MPF system. (3) is incorrect. An emergent need of money does not always enable early withdrawal unless situations like terminal illnesses or total incapacity occur."
  },
  {
    questionNumber: 20,
    reference: "BAFS600C3Ch3-20",
    text: "Which of the following people is/are required to enrol in the Mandatory Provident Fund (MPF) scheme?\n\n(1) a domestic helper who has served a local family for two years\n(2) a worker in the catering industry\n(3) a construction worker who is employed for a month",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (3) only",
      D: "(2) and (3) only"
    },
    answer: "C",
    explanation: "(1) is incorrect. Domestic helpers are not required to join the MPF scheme. (2) and (3) are correct. Workers in construction and catering industries are required to join the MPF scheme regardless of their employment period."
  },
  {
    questionNumber: 21,
    reference: "BAFS600C3Ch3-21",
    text: "Which of the following statements are INCORRECT about the MPF system?\n\n(1) Employees can make additional contributions to the scheme on a voluntary basis apart from the regular mandatory contributions.\n(2) All MPF schemes are of low risks so as to protect employees’ investments.\n(3) The investment risks are shared among employees.",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "C",
    explanation: "(1) is correct. Employees can make extra contributions. (2) is incorrect. Some funds in MPF are of high risks. (3) is incorrect. Employees have to bear all their own investment risks."
  },
  {
    questionNumber: 22,
    reference: "BAFS600C3Ch3-22",
    text: "Which of the following are the rights of investors and consumers of financial products?\n\n(1) ask for reasons behind an investment recommendation given by banks or brokers\n(2) make complaints if financial institutions or intermediaries mishandle investments\n(3) give clear instructions to their brokers and financial partners",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "A",
    explanation: "(1) is correct. Investors have the right to ask for the rationale behind the investment recommendation. (2) is correct. They have the right to complain if they suffer losses due to mishandling. (3) is incorrect. Giving clear instructions is a responsibility of an investor instead of a right."
  },
  {
    questionNumber: 23,
    reference: "BAFS600C3Ch3-23",
    text: "Which of the following are the responsibilities of investors?\n\n(1) sign contracts only after understanding their details and terms\n(2) bear the risk of the financial products they invest in\n(3) check account statements and transaction documents regularly",
    options: {
      A: "(1) and (2) only",
      B: "(1) and (3) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "D",
    explanation: "(1) is correct. It is the responsibility of investors to fully understand the contract terms before signing. (2) is correct. Investors are responsible for bearing risks of their investment choices. (3) is correct. Investors should monitor the activities in their accounts regularly."
  },
  {
    questionNumber: 24,
    reference: "BAFS600C3Ch3-24",
    text: "Zoe is a university fresh graduate who has just started her career as an accounting trainee. Which of the following is the LEAST possible financial need for her?",
    options: {
      A: "accumulating wealth",
      B: "having estate planning",
      C: "reserving money for further education",
      D: "saving for home purchases"
    },
    answer: "B",
    explanation: "Zoe is just at the stage of a young single. She does not have much money and property so it is not urgent for her to consider the inheritance of her own properties. At this stage, she should accumulate wealth for later stages."
  },
  {
    questionNumber: 25,
    reference: "BAFS600C3Ch3-25",
    text: "Compared with shares and shareholders, – the role of a bond investor is a/an (i) . – the risk of buying bonds is usually (ii) .",
    options: {
      A: "(i) creditor (ii) lower",
      B: "(i) creditor (ii) higher",
      C: "(i) owner (ii) lower",
      D: "(i) owner (ii) higher"
    },
    answer: "A",
    explanation: "Bondholders are like creditors of a company. They can receive periodic payments and get back the principals. Besides, the risk of bond investment is lower generally. Unlike shares, bond prices do not fluctuate significantly."
  },
  {
    questionNumber: 26,
    reference: "BAFS600C3Ch3-26",
    text: "Which of the following is the situation where an MPF scheme member can withdraw his/her past contribution before retirement?",
    options: {
      A: "departure from Hong Kong",
      B: "temporary incapacity",
      C: "a balance of not more than $5,000 with no contributions made for 6 months",
      D: "terminal illnesses"
    },
    answer: "D",
    explanation: "If a scheme member suffers from an illness which may reduce his/her life expectancy to less than 12 months, he/she can withdraw from the scheme before retirement. A is incorrect. Temporary departure is not qualified. B is incorrect. Withdrawal is only allowed under total incapacity. C is incorrect. The balance must be $5,000 or less with no contribution for 12 months."
  },
  {
    questionNumber: 27,
    reference: "BAFS600C3Ch3-27",
    text: "Which of the following are INCORRECT regarding the MPF scheme?\n\n(1) Exempted persons include domestic employees, self-employed hawkers and people covered by statutory pension.\n(2) Employees but not employers can make extra voluntary contributions.\n(3) All scheme members have to make mandatory contributions amounting to 5% of their income.",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "C",
    explanation: "(1) is correct. Exempted persons include domestic employees, self-employed hawkers, etc. (2) is incorrect. Both employers and employees can make extra voluntary contribution. (3) is incorrect. Not all scheme members have to make mandatory contributions (e.g. those with monthly salary < HK$7,100)."
  },
  {
    questionNumber: 28,
    reference: "BAFS600C3Ch3-28",
    text: "Which of the following is the possible gain of a bondholder?",
    options: {
      A: "interim dividend",
      B: "final dividend",
      C: "interest directly proportional to the net profit",
      D: "bond price appreciation"
    },
    answer: "D",
    explanation: "Some bonds can be traded in the market. When bond price rises, bondholders can gain. It is called bond price appreciation. A and B are incorrect. Bondholders are not entitled to get dividends. C is incorrect. Bondholders get a fixed interest."
  },
  {
    questionNumber: 29,
    reference: "BAFS600C3Ch3-29",
    text: "Which of the following people can withdraw the accrued benefits of the MPF scheme?\n\n(1) Amy who retired early at the age of 60\n(2) Ben whose MPF account balance was $7,100 with no contribution made for 12 months\n(3) Candy who decided to travel around the world within six months",
    options: {
      A: "(1) only",
      B: "(1) and (2) only",
      C: "(2) and (3) only",
      D: "(1), (2) and (3)"
    },
    answer: "A",
    explanation: "(1) is correct. Accrued benefits can be withdrawn by people who retire early at the age of 60 or above. (2) is incorrect. Only those whose account balances are $5,000 or less can withdraw. (3) is incorrect. Candy can withdraw only when she departs from Hong Kong permanently."
  },
  {
    questionNumber: 30,
    reference: "BAFS600C3Ch3-30",
    text: "Which of the following statements is/are correct?\n\n(1) Sarah, an employer, needs to contribute to the employee’s account even if the employee’s monthly salary is lower than $7,100.\n(2) Susan, an employee with a monthly salary of $7,100, needs not contribute to her MPF account.\n(3) Sally, a self-employed taxi driver with a monthly salary of $7,100, needs not contribute to her MPF account.",
    options: {
      A: "(1) only",
      B: "(2) only",
      C: "(1) and (2) only",
      D: "(1) and (3) only"
    },
    answer: "A",
    explanation: "(1) is correct. Although an employee needs not contribute if the monthly salary is lower than $7,100, the employer has to do so. (2) is incorrect. Employee needs not contribute if the monthly salary is lower than $7,100, but at $7,100 they must. (3) is incorrect. A self-employed person with salary >= $7,100 should contribute."
  },
  {
    questionNumber: 31,
    reference: "BAFS600C3Ch3-31",
    text: "Mr. Chan is an employee while Mr. Wong is a self-employed tutor. Both of their monthly salaries are $20,000. Which of the following statements is INCORRECT?",
    options: {
      A: "They are required to contribute at least $1,000 in their MPF accounts.",
      B: "They are allowed to contribute more than $1,000 in their MPF accounts.",
      C: "The mandatory monthly contributions to their MPF accounts are the same.",
      D: "They have the right to change the allocation of their contributions in the MPF scheme."
    },
    answer: "C",
    explanation: "For Mr. Chan (an employee), the employer will also contribute $1,000. The total mandatory monthly contribution is $2,000 for him. For Mr. Wong, the mandatory contribution is $1,000 only. A is correct (20,000 x 5% = $1,000). B is correct (voluntary contributions). D is correct."
  }
];
