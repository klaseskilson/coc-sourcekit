import Foundation

public struct Greeter {
    public let name: String

    public init(name: String) {
        self.name = name
    }

    public func greet() -> String {
        "Hello, \(name)!"
    }
}

public enum Math {
    public static func add(_ a: Int, _ b: Int) -> Int {
        a + b
    }

    public static func factorial(_ n: Int) -> Int {
        precondition(n >= 0, "factorial requires n >= 0")
        return (1...max(1, n)).reduce(1, *)
    }
}
