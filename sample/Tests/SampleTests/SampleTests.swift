import XCTest
@testable import Sample

final class SampleTests: XCTestCase {
    func testGreet() {
        let greeter = Greeter(name: "World")
        XCTAssertEqual(greeter.greet(), "Hello, World!")
    }

    func testAdd() {
        XCTAssertEqual(Math.add(2, 3), 5)
    }

    func testFactorial() {
        XCTAssertEqual(Math.factorial(5), 120)
    }
}
