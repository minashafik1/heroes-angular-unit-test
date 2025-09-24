
// describe("2-message component testing:", () => {

//     it("expect component template to be empty", () => {
//         //Note: there is @if"messageService.messages.length" in line 1 in template
//     })
//     it("then expect div.msg to have the messages after setting it", () => { })
// })

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessagesForLab } from './messages.lab';

import { MessageService } from '../../services/message/message.service';
import { By } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';



describe("2-message component testing:", () => {
    let component: MessagesForLab;
    let fixture: ComponentFixture<MessagesForLab>;
    let service: MessageService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [MessagesForLab],
            providers: [MessageService, provideZonelessChangeDetection()]
        });
        fixture = TestBed.createComponent(MessagesForLab);
        component = fixture.componentInstance;
        service = TestBed.inject(MessageService);
    });

    it("expect component template to be empty", () => {
        fixture.detectChanges();
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.querySelector('.msg')).toBeNull();
    });

    it("then expect div.msg to have the messages after setting it", () => {
        service.messages.push(
            { id: 1, message: "Test message " },
            { id: 2, message: "Test message " }
        );
        fixture.detectChanges();

        const msgEls  = fixture.debugElement.queryAll(By.css('.msg'));
        expect(msgEls .length).toBe(2);
        expect(msgEls [0].nativeElement.textContent).toContain("Test message ");
        expect(msgEls [1].nativeElement.textContent).toContain("Test message ");
    });
});
