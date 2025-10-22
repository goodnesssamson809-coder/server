const TermsConditions = () => {
  return (
    <div className="w-full h-screen overflow-auto relative pt-[80px] pb-[60px] px-4">
      <div className="mx-auto max-w-[600px]">
        <h1 className="text-[1.75rem] sm:text-[2rem] font-bold text-center">
          Terms and Conditions
        </h1>
      </div>
      <div className="flex flex-col items-center md:items-stretch justify-between flex-wrap md:flex-row gap-4 mt-[34px] max-w-[1100px] mx-auto">
        <div className="flex flex-col gap-5">
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            Ghostswap offers an innovative staking service that allows you to
            lock or "stake" your Digital Assets on the Blockchain for a
            specified period, providing the opportunity to earn additional
            Digital Assets or "staking rewards" in return (“Staking Service”).
            Please note that staked Digital Assets are not protected by the
            Federal Deposit Insurance Corporation (FDIC), the Securities
            Investor Protection Corporation (SPIC), the UK Financial Ombudsman
            Services, the European Securities and Markets Authority (ESMA), or
            any other similar protections.
          </span>
        </div>
        <div className="flex flex-col gap-5">
          <h5 className="text-[1.6rem]">Staking Options</h5>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            Our Staking Service offers two flexible options to suit your
            investment goals:
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            <span className="text-white"># 3 - Month Staking: </span>Lock your
            assets for three months to earn rewards.
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            <span className="text-white"># 6 - Month Staking: </span>Opt for a
            longer commitment of six months to maximize your staking rewards.
          </span>
        </div>
        <div className="flex flex-col gap-5">
          <h5 className="text-[1.6rem]">Terms of Service</h5>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            During your participation in the Staking Service, your staked
            Digital Assets will be restricted from transfer or sale (“Staked”).
            If you decide to unstake your Digital Assets before the end of the
            agreed period, a 20% early unstake penalty fee will apply.
            Additionally, you will not receive any rewards if you choose to
            withdraw your tokens early. This fee will be deducted from your
            staking account balance, and you will not earn rewards on the
            balance of your staked assets during the notice period required for
            unstaking.
          </span>
        </div>
        <div className="flex flex-col gap-5">
          <h5 className="text-[1.6rem]">Additional Terms</h5>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            Eligibility: By using the Staking Service, you confirm that you are
            of legal age to enter into contracts and that you are not barred
            from using the service under any applicable laws.
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            Risk Acknowledgment: You acknowledge that staking Digital Assets
            involves risks, including but not limited to, loss of principal and
            changes in regulatory frameworks that could impact the service.
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            Non-Transferability: The rights and obligations under this agreement
            are non-transferable without the prior written consent of
            Ghostswap.
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            Force Majeure: Ghostswap is not liable for any delay or failure to
            perform resulting from causes outside its reasonable control,
            including but not limited to natural disasters, war, acts of
            terrorism, labor disputes, or governmental actions.
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            No Warranty: The Staking Service is provided on an "as is" and "as
            available" basis. Ghostswap makes no warranties, expressed or
            implied, regarding the service, including but not limited to,
            warranties of merchantability, fitness for a particular purpose, or
            non-infringement.
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            Limitation of Liability: In no event will Ghostswap be liable for
            any indirect, incidental, special, consequential, or punitive
            damages, including but not limited to, loss of profits, data, use,
            or other economic advantage, whether in an action in contract, tort,
            or otherwise, arising out of or in connection with your use of the
            Staking Service.
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            Indemnification: You agree to indemnify, defend, and hold harmless
            Ghostswap, its affiliates, and their respective officers,
            directors, employees, and agents from and against any and all
            claims, liabilities, damages, losses, or expenses, including
            reasonable attorneys' fees and costs, arising out of or in any way
            connected with your access to or use of the Staking Service.
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            Dispute Resolution: Any disputes arising out of or relating to this
            agreement shall be resolved through binding arbitration in
            accordance with the rules of the American Arbitration Association.
            The arbitration shall take place in a mutually agreed-upon location,
            and the award shall be final and binding upon both parties.
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            Governing Law: This agreement shall be governed by and construed in
            accordance with the laws of the jurisdiction in which Ghostswap
            operates, without regard to its conflict of law principles.
          </span>
          <span className="text-[1.1rem] text-[#F0F0F0cc]">
            By participating in the Ghostswap Staking Service, you agree to
            abide by these terms and conditions. If any term or condition of
            this agreement is unacceptable to you, you must not use the Staking
            Service. For further inquiries, please contact our support team.
          </span>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
