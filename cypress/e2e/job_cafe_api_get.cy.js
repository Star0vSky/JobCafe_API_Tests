///<reference types = "Cypress"/>


describe('Get Jobs Test', () => {

  it('get all jobs', () => {

    cy.request('/').then((response) => {
      console.log(response),
        expect(response.status).equal(200),
        expect(response.statusText).equal("OK")
    })
  })

  it('verify jobs result list', () => {
    cy.request('/').then((response) => {
      console.log(response.body.content);
      expect(response.body.content).not.be.empty;
    });
  });

  it('job listing has id', () => {
    cy.request('/').then((response) => {
      console.log(response.body.content);
      expect(response.body.content[0]).have.property("id");
      expect(response.body.content[0].id).equal("654286613f7d791f7b3e7b20")
    });
  });


  it('job listing has name', () => {
    cy.request('/').then((response) => {
      console.log(response.body.content);
      expect(response.body.content[0]).have.property("company").equal("Nicolas Inc")
      // expect(response.body.content[0].company).equal("Nicolas Inc")
    });
  });

  it('job listing has all details total', () => {
    cy.request('/').then((response) => {
      const position = response.body.content[1];
      console.log(position);
      expect(position).to.have.property("position").equal("Global Web Designer");
      expect(position).to.have.property("location").equal("New Guiseppe");
      expect(position).to.have.property("seniority").equal("Liaison");
      expect(position).to.have.property("description").equal("Regional");
      expect(position).to.have.property("salary").equal("100k");
      expect(position).to.have.property("link").contain("http");

    });
  });

  it('search by location', () => {
    cy.request('/?location=Toronto').then((response) => {
      let resultList = response.body.content;
      console.log(resultList);
      expect(response.status).equal(200);

      for(let i=0; i<resultList.length; i++){
      expect(resultList[i].location).contain('Toronto');
      }
      
    });
  });


})