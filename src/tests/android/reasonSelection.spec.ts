import ReasonSelectionPage from '../../pageobjects/reasonSelection.page';
import { expect, $$, $ } from '@wdio/globals';
import assert from 'assert'; 

describe('Reason Selection Screen - Default Behaviour', () => {

    it('should display the correct default UI state', async () => {
        expect(await ReasonSelectionPage.isBackButtonVisible()).toBe(true);

        expect(await ReasonSelectionPage.getTitleText()).toBe("Failure Reason");

        expect(await ReasonSelectionPage.isSkipButtonVisible()).toBe(true);

        expect(await ReasonSelectionPage.isNextButtonEnabled()).toBe(false);

        expect(await ReasonSelectionPage.areAllCheckboxesUnselected()).toBe(true);
    });

    it('should enable NEXT button when a checkbox is selected and disable it when unchecked', async () => {
    const checkboxes = await $$('//android.widget.CheckBox'); 
    const nextButton = await $('//android.widget.TextView[@text="NEXT"]/..'); 
    const backButton = await $('//android.widget.Button[@index="0"]'); 
    const skipButton = await $('//android.widget.TextView[@text="SKIP"]/..'); 

    for (let checkbox of checkboxes) {
      await checkbox.click(); 
      await nextButton.waitForEnabled({ timeout: 10000, reverse: false });

      const isNextButtonEnabled = await nextButton.isEnabled(); 
      expect(isNextButtonEnabled).toBe(true); 

      await backButton.click();
      
      await skipButton.click();

      await nextButton.waitForEnabled({ timeout: 10000, reverse: true });

      const isNextButtonDisabled = await nextButton.isEnabled(); 
      expect(isNextButtonDisabled).toBe(false); 
    }
  });

  it('should select second checkbox and unselect the first one', async () => {
    const firstCheckbox = await $('//android.view.View[@index="0" and @clickable="true"]');
    const secondCheckbox = await $('//android.view.View[@index="1" and @clickable="true"]');

    // Step 1: Select first checkbox
    await firstCheckbox.click();

    // Step 2: Select second checkbox
    await secondCheckbox.click();

    // Step 3: Verify first checkbox is unselected
    const isFirstCheckboxSelected = await firstCheckbox.isSelected();
    assert.strictEqual(isFirstCheckboxSelected, false, 'First checkbox should be unselected');
  });

  it('next button test', async () => {
    const firstCheckbox = await $('//android.view.View[@index="0" and @clickable="true"]');
    const nextButton = await $('//android.widget.TextView[@text="NEXT"]/..');

    await firstCheckbox.click();
    await nextButton.click();

    const title = await $('//android.widget.TextView[@text="Add Attempt Proof"]');
  })

  it('skip button test', async () => {
    const skipButton = await $('//android.widget.TextView[@text="SKIP"]');
    await skipButton.click();

    const title = await $('//android.widget.TextView[@text="Add Comment"]');
  })

});
