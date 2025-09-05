Feature: Job Share Link Verification
@ShareLink

  Scenario: Login, copy first job card’s share link, open in new tab, and verify job details match
    Given I login to the Tichi application
    And I am on the All Categories page
    When I copy the share link of the first job card
    And I open the copied link in a new tab
    Then the job details on the new page should match the first job card
