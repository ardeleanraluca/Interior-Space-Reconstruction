import {Component, EventEmitter, Input, Output} from '@angular/core';
import {MatFormField} from "@angular/material/form-field";
import {MatIcon} from "@angular/material/icon";
import {MatInput} from "@angular/material/input";
import {MatTooltip} from "@angular/material/tooltip";
import {NgIf} from "@angular/common";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {GeneratorParameters} from "../../models/Parameters";
import {CdkTextareaAutosize} from "@angular/cdk/text-field";

@Component({
  selector: 'app-generator-parameters',
  standalone: true,
  imports: [
    MatFormField,
    MatIcon,
    MatInput,
    MatTooltip,
    NgIf,
    ReactiveFormsModule,
    FormsModule,
    CdkTextareaAutosize
  ],
  templateUrl: './generator-parameters.component.html',
  styleUrl: './generator-parameters.component.css'
})
export class GeneratorParametersComponent {
  @Output() shouldDisplayParameters = new EventEmitter<boolean>();
  @Output() updateParameters = new EventEmitter<GeneratorParameters>();

  initParameters: GeneratorParameters = {
    negative_prompt: 'unrealistis, low resolution, ugly,painted,unfinished objects, cartoon,Oil painting, drawing,b&w',
    number_of_images: 2,
    strength: 0.8,
    steps: 50,
    seed: ''
  }

  @Input() parameters: GeneratorParameters = this.initParameters;

  shouldDisplayParametersPanel(value: boolean) {
    this.shouldDisplayParameters.emit(value);
  }

  updateValue(event: any, index: number) {
    if (index == 0)
      this.parameters.negative_prompt = event.target.value!
    else if (index == 1)
      this.parameters.number_of_images = event.target.value!
    else if (index == 2)
      this.parameters.strength = event.target.value!;
    else if (index == 3)
      this.parameters.steps = event.target.value!;
    else if (index == 4)
      this.parameters.seed = event.target.value!;

    this.updateParameters.emit(this.parameters);
  }

}
