import { DatePipe } from "@angular/common";
import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: "customDataPipe",
    standalone: false
})

/**
 * @since 1.1.0
 * Creation dun custom dite pipe pour formatter datetimepoint
 */
export class CustomDatePipe extends DatePipe implements PipeTransform {
  override transform(value: any, args?: any): any {
    // Angular21 NG02100: InvalidPipeArgument: 'NG02300: Suspicious use of week-based year "Y" in date pattern "dd/MM/YYYY HH:mm". Did you mean to use calendar year "y" instead?
    // return super.transform(value * 1000, "dd/MM/YYYY HH:mm");
    return super.transform(value * 1000, "dd/MM/yyyy HH:mm");
  }
}
