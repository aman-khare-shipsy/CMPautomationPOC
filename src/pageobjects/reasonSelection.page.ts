import { $, $$ } from '@wdio/globals';
class ReasonSelectionPage {
    get backButton() {
        return $('//android.widget.Button[@index="0"]'); 
    }

    get title() {
        return $('//android.widget.TextView[@text="Failure Reason"]');
    }

    get checkboxes() {
        return $$('//android.widget.CheckBox');
    }

    get skipButton() {
        return $('//android.widget.TextView[@text="SKIP"]');
    }

    get nextButton() {
        return $('//android.widget.TextView[@text="NEXT"]/..'); 
    }

    async isBackButtonVisible() {
        return this.backButton.isDisplayed();
    }

    async getTitleText() {
        return this.title.getText();
    }

    async areAllCheckboxesUnselected() {
        const checkboxes = await $$('//android.widget.CheckBox');
        if (!checkboxes || checkboxes.length === 0) {
            throw new Error('No checkboxes found on Reason Selection screen');
        }

        for (const cb of checkboxes) {
            const selected = await cb.isSelected();
            if (selected) return false; 
        }
        return true;
    }


    async isSkipButtonVisible() {
        return this.skipButton.isDisplayed();
    }

    async isNextButtonEnabled() {
        return this.nextButton.isEnabled();
    }

    async selectCheckbox(index: number) {
        const checkboxes = await $$('//android.widget.CheckBox');
        if (checkboxes.length === 0) {
            throw new Error('No checkboxes found on Reason Selection screen');
        }
        await checkboxes[index].click();
    }

    async isCheckboxChecked(index: number) {
        const checkboxes = await $$('//android.widget.CheckBox');
        if (checkboxes.length === 0) {
            throw new Error('No checkboxes found on Reason Selection screen');
        }
        const checked = await checkboxes[index].getAttribute('checked');
        return checked === 'true';
    }

}

export default new ReasonSelectionPage();
