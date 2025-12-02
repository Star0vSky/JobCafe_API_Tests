///<reference types = "Cypress"/>


describe('Get Jobs Test', () => {
    let resultList;

    before(() => {
        
        cy.getJobList().then((data) => {
            resultList = data;
        
        });

    });


    it('check id', () => {

                    resultList.forEach((job) => {

                expect(job).to.have.property('id').that.is.a('string');
                
            });
        });


    it('check location', () => {
        
            resultList.forEach((job) => {

                expect(job.location).that.is.a('string');
            });

        });

    it('check position', () => {
       
            resultList.forEach((job) => {

                expect(job.position).that.is.a('string');

            });

        });

    it('check seniority', () => {

                   resultList.forEach((job) => {

                expect(job.seniority).and.to.be.a('string');
                

            });
        });

    it('check salary', () => {

            resultList.forEach((job) => {
                if (job.salary === 'unknown') {
                    expect(job.salary).to.equal('unknown');
                } else if (typeof job.salary === 'string') {
                    expect(job.salary).to.match(/^\d+k?$/);
                } else {
                    expect(job.salary).to.be.null;
                }
                
            });
        });

})
