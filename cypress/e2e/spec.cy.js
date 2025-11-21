///<reference types="cypress" />

describe('DummyJSON Login API Test', () => {
  const baseUrl = 'https://dummyjson.com';

  it('should return 200, contain token, and user.id is integer', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/user/login`,
      body: {
        username: 'emilys',
        password: 'emilyspass'
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(200);

      expect(response.body).to.have.property('accessToken')
      expect(response.body.accessToken).to.be.a('string');

      expect(response.body).to.have.property('id');
      expect(response.body.id).to.be.a('number');
      expect(Number.isInteger(response.body.id)).to.be.true;
    });
  });
});