describe('ClickUp Goals API tests', () => {
  const token = Cypress.env('CLICKUP_TOKEN');
  const teamId = Cypress.env('TEAM_ID');

  const headers = {
    Authorization: token,
    accept: 'application/json',
    'content-type': 'application/json'
  };

  const buildGoalBody = (name) => ({
    name,
    due_date: Date.now() + 7 * 24 * 60 * 60 * 1000,
    description: 'Goal created by Cypress API test',
    multiple_owners: true,
    owners: [],
    color: '#32a852'
  });

  let goalId;

  before(() => {
    expect(token, 'CLICKUP_TOKEN from .env').to.be.a('string').and.not.be.empty;
    expect(teamId, 'TEAM_ID from .env').to.be.a('string').and.not.be.empty;
  });

  afterEach(() => {
    if (goalId) {
      cy.request({
        method: 'DELETE',
        url: `/goal/${goalId}`,
        headers,
        failOnStatusCode: false
      }).then(() => {
        goalId = undefined;
      });
    }
  });

  it('should create, get, update and delete a goal', () => {
    const goalName = `Cypress API Goal ${Date.now()}`;
    const updatedGoalName = `${goalName} updated`;

    cy.request({
      method: 'POST',
      url: `/team/${teamId}/goal`,
      headers,
      body: buildGoalBody(goalName)
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.goal).to.have.property('id');
      expect(response.body.goal.name).to.eq(goalName);
      goalId = response.body.goal.id;
    });

    cy.then(() => {
      cy.request({
        method: 'GET',
        url: `/goal/${goalId}`,
        headers
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.goal.id).to.eq(goalId);
        expect(response.body.goal.name).to.eq(goalName);
      });
    });

    cy.then(() => {
      cy.request({
        method: 'PUT',
        url: `/goal/${goalId}`,
        headers,
        body: {
          name: updatedGoalName,
          due_date: Date.now() + 14 * 24 * 60 * 60 * 1000,
          description: 'Goal updated by Cypress API test',
          add_owners: [],
          rem_owners: [],
          color: '#1090e0'
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.goal.id).to.eq(goalId);
        expect(response.body.goal.name).to.eq(updatedGoalName);
      });
    });

    cy.then(() => {
      cy.request({
        method: 'DELETE',
        url: `/goal/${goalId}`,
        headers
      }).then((response) => {
        expect(response.status).to.eq(200);
        goalId = undefined;
      });
    });
  });

  it('should get goals list with valid token', () => {
    cy.request({
      method: 'GET',
      url: `/team/${teamId}/goal`,
      qs: { include_completed: true },
      headers
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('goals');
      expect(response.body.goals).to.be.an('array');
      expect(response.body).to.have.property('folders');
    });
  });

  it('should not get goals list with invalid token', () => {
    cy.request({
      method: 'GET',
      url: `/team/${teamId}/goal`,
      qs: { include_completed: true },
      headers: {
        Authorization: 'invalid_token',
        accept: 'application/json'
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.be.oneOf([401, 403]);
    });
  });
});
