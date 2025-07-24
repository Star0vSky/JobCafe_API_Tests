///<reference types = "Cypress"/>


describe('Get Jobs Test', () => {
    let resultList;

    before(() => {

        cy.request('/').then((response) => {
            console.log(resultList);
            expect(response.status).to.equal(200);
            resultList = response.body.content;
        });

    });


    it('check id', () => {

                    resultList.forEach((job) => {

                expect(job).to.have.property('id').that.is.a('string');
                // expect(job).to.have.property('id').and.to.be.a('string').and.not.to.be.empty;
                // for(let i=0; i<resultList.length; i++){
                // expect(resultList[i].id).not.be.empty;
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
                // expect(job.seniority).to.be.oneOf(['senior', 'middle', 'junior']);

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
                // if (job.salary !== null) {
                //     expect(job.salary).to.be.a('string');
                //   }
                // expect(job.salary === null || typeof job.salary === 'string').to.be.true;
                // expect(job).to.have.property('salary').and.to.be.a('string');

            });
        });

})
