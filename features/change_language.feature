Feature: Language Change Functionality
@ChangeLanguage

  Scenario: Login and verify language options, then switch to Tamil
    Given I login to the Tichi application
    When I open the language dropdown
    When I select "Tamil" from the language dropdown
    Then all page texts should change to Tamil
    Then I should see only English and Tamil as language options
