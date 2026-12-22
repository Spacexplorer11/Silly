export function change_word_to_number(word_number_mixed_case: string): string | null {
	let number = 0;
	let word_numbers_mapped: Array<number> = [];
	let word_number = word_number_mixed_case.toLowerCase().trimEnd().trimStart();
	let word_numbers_mapped_null_possible: Array<number | null>;
	if (word_number.includes(' and ')) {
		let parts = word_number.split(' and ', 2);
		// console.log(["a",parts]);
		word_numbers_mapped_null_possible = parts[0].split(' ').map((number) => {
			return exchange_word_for_number(number);
		});
		let numbers_after_and = parts[1];
		word_numbers_mapped_null_possible.push(
			...numbers_after_and.split(' ').map((number) => {
				return exchange_word_for_number(number);
			})
		);
		// console.log(["b",word_numbers_mapped_null_possible]);
	} else {
		word_numbers_mapped_null_possible = word_number.split(' ').map((number) => {
			return exchange_word_for_number(number);
		});
	}
	let non_multiplier_indexes: Array<number> = [];
	for (const [index, number] of word_numbers_mapped_null_possible.entries()) {
		// console.log(["c",[index, number]]);
		if (number === null) {
			return null;
		}
		word_numbers_mapped.push(number);
		if (is_non_multiplier_number(number) && index != 0) {
			non_multiplier_indexes.push(index);
		}
	}
	let elements_removed = 0;
	let numbers_to_add: Array<number> = [];
	// console.log(["d", non_multiplier_indexes]);
	for (let index of non_multiplier_indexes) {
		index -= elements_removed;
		let temp_number = 1;
		for (let i = 0; i < index; i++) {
			temp_number *= word_numbers_mapped[i];
		}
		numbers_to_add.push(temp_number);
		elements_removed += index;
		word_numbers_mapped = word_numbers_mapped.slice(index);
		// console.log(["e",word_numbers_mapped]);
		// console.log(["f",numbers_to_add]);
	}
	if (word_numbers_mapped.length > 0) {
		if (is_non_multiplier_number(word_numbers_mapped[0])) {
			if (word_numbers_mapped.length > 1) {
				let temp_number = 1;
				for (let number of word_numbers_mapped) {
					temp_number *= number;
				}
				number += temp_number;
			} else {
				number += word_numbers_mapped[0];
			}
		} else {
			for (let num of word_numbers_mapped) {
				number += num;
			}
		}
	}
	for (let num of numbers_to_add) {
		number += num;
	}
	let number_as_string = number.toString();
	let string_length = number_as_string.length;
	if (string_length > 3 && string_length <= 6) {
		let numbers_before_comma = number_as_string.substring(0, string_length - 3);
		let numbers_after_comma = number_as_string.substring(string_length - 3);
		return `${numbers_before_comma},${numbers_after_comma}`;
	}
	return number_as_string;
}

function is_non_multiplier_number(number: number): boolean {
	return number < 100;
}

function exchange_word_for_number(number_word: string) {
	if (number_word.includes('-')) {
		let words = number_word.split('-');
		let temp_number: number = 0;
		for (const word of words) {
			let word_as_number = match_word_to_number(word);
			if (word_as_number != null) {
				temp_number += word_as_number;
			}
		}
		return temp_number;
	} else {
		return match_word_to_number(number_word);
	}
}

function match_word_to_number(number_word: string): number | null {
	switch (number_word) {
		case 'zero':
			return 0;
		case 'one':
			return 1;
		case 'two':
			return 2;
		case 'three':
			return 3;
		case 'four':
			return 4;
		case 'five':
			return 5;
		case 'six':
			return 6;
		case 'seven':
			return 7;
		case 'eight':
			return 8;
		case 'nine':
			return 9;
		case 'ten':
			return 10;
		case 'eleven':
			return 11;
		case 'twelve':
			return 12;
		case 'thirteen':
			return 13;
		case 'fourteen':
			return 14;
		case 'fifteen':
			return 15;
		case 'sixteen':
			return 16;
		case 'seventeen':
			return 17;
		case 'eighteen':
			return 18;
		case 'nineteen':
			return 19;
		case 'twenty':
			return 20;
		case 'thirty':
			return 30;
		case 'forty':
			return 40;
		case 'fifty':
			return 50;
		case 'sixty':
			return 60;
		case 'seventy':
			return 70;
		case 'eighty':
			return 80;
		case 'ninety':
			return 90;
		case 'hundred':
			return 100;
		case 'thousand':
			return 1000;
		case 'million':
			return 1_000_000;
		case 'billion':
			return 1_000_000_000;
		default:
			return null;
	}
}
