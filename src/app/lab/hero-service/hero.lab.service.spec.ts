// describe("3-hero service (http) testing:", () => {
    
//     it("getHeroes function: send request and receive response successfully", () => { })
//     it("updateHero function: send request and receive response successfully", () => { })
// })
import 'zone.js';
import 'zone.js/testing';

import { TestBed } from '@angular/core/testing';
import {  HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { HeroServiceForLab } from './hero.lab.service';
import { provideHttpClient } from '@angular/common/http';

describe("3-hero service (http) testing:", () => {
  let heroService: HeroServiceForLab;
  let httpController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      
      providers: [
        HeroServiceForLab,
        provideHttpClient(),
        provideHttpClientTesting()
      ],
    });

    heroService = TestBed.inject(HeroServiceForLab);
    httpController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    
    httpController.verify();
  });

  it('should fetch heroes list successfully from API', () => {
    const fakeHeroes = [
      { id: 10, name: "Flash", strength: 95 },
      { id: 20, name: "Wonder Woman", strength: 110 }
    ];

    heroService.getHeroes().subscribe((heroes) => {
      expect(heroes).toBeTruthy();
      expect(heroes.length).toEqual(2);
      expect(heroes[0].name).toContain("Flash");
    });

    const req = httpController.expectOne('http://localhost:3000/heroes');
    expect(req.request.method).toBe('GET');

    req.flush(fakeHeroes);
  });

  it('should update hero and return updated data', () => {
    const heroToUpdate = { id: 10, name: "Flash Reborn", strength: 150 };

    heroService.updateHero(heroToUpdate).subscribe((response) => {
      expect(response).toBeDefined();
      expect(response.name).toEqual("Flash Reborn");
    });

    const req = httpController.expectOne('http://localhost:3000/heroes');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.id).toBe(10);

    req.flush(heroToUpdate);
  });
});
