import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { IonicModule } from '@ionic/angular';
import { of } from 'rxjs';

import { HomePage } from './home.page';
import { CategoriesService } from '../core/services/categories.service';
import { FeatureFlagsService } from '../core/services/feature-flags.service';
import { TasksService } from '../core/services/tasks.service';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomePage],
      imports: [IonicModule.forRoot(), FormsModule, RouterTestingModule],
      providers: [
        {
          provide: TasksService,
          useValue: {
            tasks$: of([]),
            addTask: () => undefined,
            toggleCompleted: () => undefined,
            deleteTask: () => undefined
          }
        },
        {
          provide: CategoriesService,
          useValue: {
            categories$: of([])
          }
        },
        {
          provide: FeatureFlagsService,
          useValue: {
            categoryCreationEnabled$: of(true)
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
